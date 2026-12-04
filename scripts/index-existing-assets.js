/**
 * Safe, idempotent CLI tool to scan existing physical assets under public/uploads,
 * public/images, and favicon files, register them into Railway MySQL (upload_folders
 * and upload_files) without creating duplicates, and report missing DB/JSON references.
 *
 * Usage:
 *   node scripts/index-existing-assets.js --dry-run
 *   node scripts/index-existing-assets.js --apply
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

let mysql = null;
try {
  mysql = require('mysql2/promise');
} catch {}

// Load .env manually if run via plain node CLI
function loadEnvFile() {
  const envPath = path.join(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

const SYSTEM_FOLDERS = [
  'about', 'banner-meta', 'blog', 'career', 'client', 'college', 'counters',
  'country', 'free-quote', 'gallery', 'gallery-category', 'hiring-position',
  'internship', 'portfolio', 'products', 'services', 'slider', 'testimonial',
  'technology', 'university', 'workshop', 'qr-codes',
];

const FOLDER_MAP = {
  internships: 'internship',
  internship: 'internship',
  services: 'services',
  service: 'services',
  about: 'about',
  ceo: 'about',
  technologies: 'technology',
  technology: 'technology',
  blog: 'blog',
  career: 'career',
  client: 'client',
  gallery: 'gallery',
  portfolio: 'portfolio',
  products: 'products',
  slider: 'slider',
  testimonial: 'testimonial',
  workshop: 'workshop',
  'qr-codes': 'qr-codes',
};

const MIME_BY_EXT = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  pdf: 'application/pdf',
};

function walkFiles(dirPath, publicRoot, out) {
  if (!fs.existsSync(dirPath)) return;
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    const abs = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      walkFiles(abs, publicRoot, out);
    } else if (entry.isFile()) {
      out.push({
        absPath: abs,
        relPath: path.relative(publicRoot, abs).replace(/\\/g, '/'),
        stat: fs.statSync(abs),
      });
    }
  }
}

async function main() {
  loadEnvFile();
  const apply = process.argv.includes('--apply');
  const dryRun = !apply;

  const publicRoot = path.resolve(process.cwd(), 'public');
  const discovered = [];

  const imgList = [];
  walkFiles(path.join(publicRoot, 'images'), publicRoot, imgList);
  for (const item of imgList) {
    const parts = item.relPath.split('/');
    const sub = parts.length > 2 ? parts[1].toLowerCase() : '';
    discovered.push({
      ...item,
      folderSlug: FOLDER_MAP[sub] || 'banner-meta',
      publicUrl: `/${item.relPath}`,
    });
  }

  for (const fav of ['favicon.png', 'favicon.ico']) {
    const abs = path.join(publicRoot, fav);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      discovered.push({
        absPath: abs,
        relPath: fav,
        stat: fs.statSync(abs),
        folderSlug: 'banner-meta',
        publicUrl: `/${fav}`,
      });
    }
  }

  const upList = [];
  walkFiles(path.join(publicRoot, 'uploads'), publicRoot, upList);
  for (const item of upList) {
    const parts = item.relPath.split('/');
    const sub = parts.length > 2 ? parts[1].toLowerCase() : '';
    discovered.push({
      ...item,
      folderSlug: FOLDER_MAP[sub] || 'banner-meta',
      publicUrl: `/${item.relPath}`,
    });
  }

  // Scan JSON stores for missing file references
  const missingRefs = [];
  const storeFiles = [
    'data/phase3-store.json',
    'data/internships-store.json',
    'data/services-snapshot.json',
    'data/company-pages-store.json',
    'data/management-store.json',
  ];
  const seenMissing = new Set();
  for (const relStore of storeFiles) {
    const absStore = path.join(process.cwd(), relStore);
    if (!fs.existsSync(absStore)) continue;
    const raw = fs.readFileSync(absStore, 'utf8');
    const matches = raw.match(/(?:\/uploads|\/images)\/[A-Za-z0-9._\-\/]+/g) || [];
    for (const m of matches) {
      if (m.length <= 9) continue;
      const absAsset = path.join(publicRoot, m.replace(/^\/+/, ''));
      if (!fs.existsSync(absAsset) && !seenMissing.has(m)) {
        seenMissing.add(m);
        missingRefs.push({ url: m, source: relStore });
      }
    }
  }

  console.log(`\n=== Aarnik Uploads Asset Migration (${dryRun ? 'DRY RUN' : 'APPLY MODE'}) ===`);
  console.log(`Physical files discovered on disk: ${discovered.length}`);

  const byFolder = {};
  for (const d of discovered) {
    byFolder[d.folderSlug] = (byFolder[d.folderSlug] || 0) + 1;
  }
  console.log('Folder distribution:', byFolder);

  if (missingRefs.length > 0) {
    console.log(`\nMissing referenced assets found in stores (${missingRefs.length}):`);
    for (const m of missingRefs) {
      console.log(`  - ${m.url} (referenced in ${m.source})`);
    }
  } else {
    console.log('\nMissing referenced assets: 0');
  }

  if (dryRun) {
    console.log('\nDry run complete. No database records modified. Run with --apply to index into MySQL.');
    return;
  }

  if (!mysql) {
    throw new Error('mysql2/promise package is not available.');
  }

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'aarnik_technology_db',
  });

  try {
    for (const slug of SYSTEM_FOLDERS) {
      await conn.query(
        `INSERT IGNORE INTO upload_folders (id, name, slug, path, parentId, isSystem, createdBy, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, NULL, 1, 'migration-cli', NOW(3), NOW(3))`,
        [`fld_${slug}`, slug, slug, `/uploads/${slug}`]
      );
    }

    let inserted = 0;
    for (const item of discovered) {
      const displayName = path.basename(item.relPath);
      const ext = path.extname(displayName).replace('.', '').toLowerCase() || 'dat';
      const mimeType = MIME_BY_EXT[ext] || 'application/octet-stream';
      const id = `med_${crypto.createHash('sha1').update(item.relPath).digest('hex').slice(0, 16)}`;
      const checksum = crypto.createHash('sha256').update(fs.readFileSync(item.absPath)).digest('hex');

      const [res] = await conn.query(
        `INSERT IGNORE INTO upload_files
         (id, folderId, displayName, originalFilename, storageKey, storageDriver, publicUrl, mimeType, extension, size, visibility, checksum, uploadedBy, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, 'public_asset', ?, ?, ?, ?, 'public', ?, 'migration-cli', ?, ?)`,
        [
          id,
          `fld_${item.folderSlug}`,
          displayName,
          displayName,
          item.relPath,
          item.publicUrl,
          mimeType,
          ext,
          item.stat.size,
          checksum,
          item.stat.mtime,
          item.stat.mtime,
        ]
      );
      if (res && res.affectedRows > 0) inserted += 1;
    }

    console.log(`\nMySQL indexing complete. Newly registered rows: ${inserted}`);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('Migration failed:', err.message || err);
  process.exit(1);
});
