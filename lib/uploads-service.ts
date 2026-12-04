import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { getDbPool } from './db';
import {
  StorageDriver,
  deleteStorageObject,
  ensureLocalStorageDirectories,
  formatFileSize,
  getCanonicalMimeType,
  getStorageConfig,
  putStorageObject,
  readStorageObject,
  resolveSafePathUnder,
  sanitizeDisplayFilename,
  sanitizeFolderSlug,
  validateAndSanitizeUpload,
} from './media-storage';

export interface UploadFolderRecord {
  id: string;
  name: string;
  slug: string;
  path: string;
  parentId: string | null;
  isSystem: boolean;
  createdBy?: string | null;
  createdAt: string;
  updatedAt: string;
  itemCount?: number;
}

export interface UploadFileRecord {
  id: string;
  folderId: string;
  folderPath?: string;
  displayName: string;
  originalFilename: string;
  storageKey: string;
  storageDriver: StorageDriver | string;
  publicUrl: string;
  mimeType: string;
  extension: string;
  size: number;
  formattedSize: string;
  visibility: 'public' | 'private';
  checksum?: string | null;
  uploadedBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AssetReferenceInfo {
  module: string;
  recordTitle: string;
  field: string;
}

export interface AssetMigrationReport {
  dryRun: boolean;
  storageDriver: string;
  volumeRoot: string;
  physicalFilesScanned: number;
  alreadyIndexedCount: number;
  newlyIndexedCount: number;
  newlyIndexed: Array<{ folderPath: string; filename: string; publicUrl: string; size: number }>;
  missingReferencedFiles: Array<{ url: string; source: string }>;
}

export type SortOption = 'name_asc' | 'name_desc' | 'newest' | 'oldest' | 'largest' | 'smallest';
export type FilterOption = 'all' | 'folders' | 'images' | 'pdfs' | 'documents' | 'videos' | 'other';

export const SYSTEM_ROOT_FOLDER_DEFS: Array<{ slug: string; createdAt: string }> = [
  { slug: 'about', createdAt: '2026-10-12T10:00:00.000Z' },
  { slug: 'banner-meta', createdAt: '2026-10-21T10:00:00.000Z' },
  { slug: 'blog', createdAt: '2026-05-22T10:00:00.000Z' },
  { slug: 'career', createdAt: '2026-11-19T10:00:00.000Z' },
  { slug: 'client', createdAt: '2026-10-10T10:00:00.000Z' },
  { slug: 'college', createdAt: '2026-04-29T10:00:00.000Z' },
  { slug: 'counters', createdAt: '2024-09-20T10:00:00.000Z' },
  { slug: 'country', createdAt: '2026-04-29T10:00:00.000Z' },
  { slug: 'free-quote', createdAt: '2026-10-19T10:00:00.000Z' },
  { slug: 'gallery', createdAt: '2026-10-12T10:00:00.000Z' },
  { slug: 'gallery-category', createdAt: '2026-04-25T10:00:00.000Z' },
  { slug: 'hiring-position', createdAt: '2026-08-04T10:00:00.000Z' },
  { slug: 'internship', createdAt: '2026-11-25T10:00:00.000Z' },
  { slug: 'portfolio', createdAt: '2026-11-25T10:00:00.000Z' },
  { slug: 'products', createdAt: '2026-11-25T10:00:00.000Z' },
  { slug: 'services', createdAt: '2026-11-25T10:00:00.000Z' },
  { slug: 'slider', createdAt: '2026-10-03T10:00:00.000Z' },
  { slug: 'testimonial', createdAt: '2026-10-12T10:00:00.000Z' },
  { slug: 'technology', createdAt: '2026-10-18T10:00:00.000Z' },
  { slug: 'university', createdAt: '2026-10-10T10:00:00.000Z' },
  { slug: 'workshop', createdAt: '2026-10-15T10:00:00.000Z' },
  { slug: 'qr-codes', createdAt: '2026-11-25T10:00:00.000Z' },
];

const PUBLIC_SUBFOLDER_TO_ROOT: Record<string, string> = {
  internships: 'internship',
  internship: 'internship',
  services: 'services',
  service: 'services',
  about: 'about',
  ceo: 'about',
  technologies: 'technology',
  technology: 'technology',
  blog: 'blog',
  blogs: 'blog',
  career: 'career',
  careers: 'career',
  client: 'client',
  clients: 'client',
  gallery: 'gallery',
  portfolio: 'portfolio',
  products: 'products',
  product: 'products',
  slider: 'slider',
  sliders: 'slider',
  testimonial: 'testimonial',
  testimonials: 'testimonial',
  workshop: 'workshop',
  workshops: 'workshop',
  'qr-codes': 'qr-codes',
};

interface CatalogSnapshot {
  version: 1;
  initializedAssets: boolean;
  folders: UploadFolderRecord[];
  files: UploadFileRecord[];
}

const globalUploadsState = globalThis as unknown as {
  __uploadTablesReady?: boolean;
  __uploadDbBootstrapDone?: boolean;
  __uploadCatalogCache?: CatalogSnapshot;
};

function getPrimaryCatalogPath(): string {
  const cfg = getStorageConfig();
  return path.join(cfg.volumeRoot, '_uploads-catalog.json');
}

function getFallbackCatalogPath(): string {
  return path.join(os.tmpdir(), 'aarnik-uploads-catalog.json');
}

function getSeedFolders(): UploadFolderRecord[] {
  return SYSTEM_ROOT_FOLDER_DEFS.map((def) => ({
    id: `fld_${def.slug}`,
    name: def.slug,
    slug: def.slug,
    path: `/uploads/${def.slug}`,
    parentId: null,
    isSystem: true,
    createdBy: 'system',
    createdAt: def.createdAt,
    updatedAt: def.createdAt,
  }));
}

function readCatalogSnapshot(): CatalogSnapshot {
  const candidates = [getPrimaryCatalogPath(), getFallbackCatalogPath()];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (parsed && Array.isArray(parsed.folders) && Array.isArray(parsed.files)) {
          globalUploadsState.__uploadCatalogCache = parsed;
          return parsed;
        }
      }
    } catch {}
  }

  if (globalUploadsState.__uploadCatalogCache) {
    return globalUploadsState.__uploadCatalogCache;
  }

  const fresh: CatalogSnapshot = {
    version: 1,
    initializedAssets: false,
    folders: getSeedFolders(),
    files: [],
  };
  writeCatalogSnapshot(fresh);
  return fresh;
}

function writeCatalogSnapshot(catalog: CatalogSnapshot): void {
  globalUploadsState.__uploadCatalogCache = catalog;
  const payload = JSON.stringify(catalog, null, 2);

  for (const target of [getPrimaryCatalogPath(), getFallbackCatalogPath()]) {
    try {
      const dir = path.dirname(target);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(target, payload, 'utf-8');
      return;
    } catch {}
  }
}

function normalizeFolderPath(rawPath?: string | null): string {
  const clean = String(rawPath || '/uploads').trim().replace(/\\/g, '/').replace(/\/+/g, '/').replace(/\/$/, '');
  if (!clean || clean === '/' || clean === '/uploads') return '/uploads';
  if (clean.includes('..') || clean.includes('\0')) return '/uploads';
  return clean.startsWith('/uploads/') ? clean : `/uploads/${clean.replace(/^\/+/, '')}`;
}

export function classifyFileCategory(file: { mimeType?: string; extension?: string }): FilterOption {
  const mime = String(file.mimeType || '').toLowerCase();
  const ext = String(file.extension || '').toLowerCase();

  if (mime.startsWith('image/') || ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(ext)) {
    return 'images';
  }
  if (mime === 'application/pdf' || ext === 'pdf') {
    return 'pdfs';
  }
  if (mime.startsWith('video/') || ['mp4', 'webm', 'mov', 'm4v'].includes(ext)) {
    return 'videos';
  }
  if (
    mime.includes('word') ||
    mime.includes('excel') ||
    mime.includes('spreadsheet') ||
    mime.includes('powerpoint') ||
    mime.includes('presentation') ||
    mime.startsWith('text/') ||
    ['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'rtf'].includes(ext)
  ) {
    return 'documents';
  }
  return 'other';
}

function formatDbFolder(row: any): UploadFolderRecord {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    path: String(row.path),
    parentId: row.parentId ? String(row.parentId) : null,
    isSystem: Boolean(row.isSystem),
    createdBy: row.createdBy ? String(row.createdBy) : null,
    createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : new Date().toISOString(),
  };
}

function formatDbFile(row: any, folderPath?: string): UploadFileRecord {
  const size = Number(row.size) || 0;
  return {
    id: String(row.id),
    folderId: String(row.folderId),
    folderPath,
    displayName: String(row.displayName),
    originalFilename: String(row.originalFilename || row.displayName),
    storageKey: String(row.storageKey),
    storageDriver: String(row.storageDriver || 'local'),
    publicUrl: String(row.publicUrl || ''),
    mimeType: String(row.mimeType || 'application/octet-stream'),
    extension: String(row.extension || ''),
    size,
    formattedSize: formatFileSize(size),
    visibility: row.visibility === 'private' ? 'private' : 'public',
    checksum: row.checksum ? String(row.checksum) : null,
    uploadedBy: row.uploadedBy ? String(row.uploadedBy) : null,
    createdAt: row.createdAt ? new Date(row.createdAt).toISOString() : new Date().toISOString(),
    updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : new Date().toISOString(),
  };
}

async function ensureUploadTablesInDb(): Promise<boolean> {
  const pool = getDbPool();
  if (!pool) return false;
  if (globalUploadsState.__uploadTablesReady) return true;

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS upload_folders (
        id VARCHAR(191) NOT NULL PRIMARY KEY,
        name VARCHAR(191) NOT NULL,
        slug VARCHAR(191) NOT NULL,
        path VARCHAR(500) NOT NULL,
        parentId VARCHAR(191) NULL,
        isSystem TINYINT(1) NOT NULL DEFAULT 0,
        createdBy VARCHAR(191) NULL,
        createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        UNIQUE KEY uq_upload_folders_path (path),
        UNIQUE KEY uq_upload_folders_parent_slug (parentId, slug),
        KEY idx_upload_folders_parent (parentId)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS upload_files (
        id VARCHAR(191) NOT NULL PRIMARY KEY,
        folderId VARCHAR(191) NOT NULL,
        displayName VARCHAR(255) NOT NULL,
        originalFilename VARCHAR(255) NOT NULL,
        storageKey VARCHAR(500) NOT NULL,
        storageDriver VARCHAR(32) NOT NULL DEFAULT 'local',
        publicUrl VARCHAR(500) NOT NULL,
        mimeType VARCHAR(191) NOT NULL,
        extension VARCHAR(32) NOT NULL,
        size INT NOT NULL DEFAULT 0,
        visibility VARCHAR(32) NOT NULL DEFAULT 'public',
        checksum VARCHAR(128) NULL,
        uploadedBy VARCHAR(191) NULL,
        createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
        updatedAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
        UNIQUE KEY uq_upload_files_storage_key (storageKey),
        UNIQUE KEY uq_upload_files_folder_name (folderId, displayName),
        KEY idx_upload_files_folder (folderId),
        KEY idx_upload_files_mime (mimeType)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);

    globalUploadsState.__uploadTablesReady = true;
    return true;
  } catch (err) {
    console.warn('[Uploads] Failed ensuring DB tables, using fallback catalog:', (err as any)?.message || err);
    return false;
  }
}

export async function ensureSystemFoldersAndAssetsInitialized(): Promise<void> {
  try {
    ensureLocalStorageDirectories();
  } catch {}

  const hasDb = await ensureUploadTablesInDb();

  if (hasDb && !globalUploadsState.__uploadDbBootstrapDone) {
    const pool = getDbPool();
    if (pool) {
      try {
        for (const def of SYSTEM_ROOT_FOLDER_DEFS) {
          const dt = new Date(def.createdAt);
          await pool.query(
            `INSERT IGNORE INTO upload_folders (id, name, slug, path, parentId, isSystem, createdBy, createdAt, updatedAt)
             VALUES (?, ?, ?, ?, NULL, 1, 'system', ?, ?)`,
            [`fld_${def.slug}`, def.slug, def.slug, `/uploads/${def.slug}`, dt, dt]
          );
        }
        await scanAndIndexExistingAssets({ dryRun: false });
        globalUploadsState.__uploadDbBootstrapDone = true;
      } catch (err) {
        console.warn('[Uploads] Bootstrap DB initialization warning:', (err as any)?.message || err);
      }
    }
    return;
  }

  // Fallback offline store bootstrap
  const catalog = readCatalogSnapshot();
  if (!catalog.initializedAssets) {
    const existingPaths = new Set(catalog.folders.map((f) => f.path));
    for (const def of SYSTEM_ROOT_FOLDER_DEFS) {
      const targetPath = `/uploads/${def.slug}`;
      if (!existingPaths.has(targetPath)) {
        catalog.folders.push({
          id: `fld_${def.slug}`,
          name: def.slug,
          slug: def.slug,
          path: targetPath,
          parentId: null,
          isSystem: true,
          createdBy: 'system',
          createdAt: def.createdAt,
          updatedAt: def.createdAt,
        });
      }
    }
    writeCatalogSnapshot(catalog);
    await scanAndIndexExistingAssets({ dryRun: false });
  }
}

async function fetchAllFoldersAndFiles(): Promise<{
  usingDb: boolean;
  folders: UploadFolderRecord[];
  files: UploadFileRecord[];
}> {
  await ensureSystemFoldersAndAssetsInitialized();
  const hasDb = await ensureUploadTablesInDb();

  if (hasDb) {
    const pool = getDbPool();
    if (pool) {
      try {
        const [folderRows]: any = await pool.query('SELECT * FROM upload_folders ORDER BY name ASC');
        const [fileRows]: any = await pool.query('SELECT * FROM upload_files ORDER BY displayName ASC');

        const folders = (folderRows || []).map(formatDbFolder);
        const folderMap = new Map<string, UploadFolderRecord>(folders.map((f: UploadFolderRecord) => [f.id, f]));
        const files = (fileRows || []).map((row: any) =>
          formatDbFile(row, folderMap.get(String(row.folderId))?.path || '/uploads')
        );

        // Keep fallback snapshot synchronized with DB state
        writeCatalogSnapshot({
          version: 1,
          initializedAssets: true,
          folders,
          files,
        });

        return { usingDb: true, folders, files };
      } catch (err) {
        console.warn('[Uploads] DB read failed, using fallback catalog:', (err as any)?.message || err);
      }
    }
  }

  const catalog = readCatalogSnapshot();
  const folderMap = new Map<string, UploadFolderRecord>(catalog.folders.map((f) => [f.id, f]));
  const files = catalog.files.map((f) => ({
    ...f,
    folderPath: folderMap.get(f.folderId)?.path || f.folderPath || '/uploads',
    formattedSize: f.formattedSize || formatFileSize(f.size),
  }));
  return { usingDb: false, folders: catalog.folders, files };
}

function buildBreadcrumb(safePath: string): Array<{ name: string; path: string }> {
  const parts = safePath.split('/').filter(Boolean);
  const breadcrumb: Array<{ name: string; path: string }> = [{ name: 'Root', path: '/uploads' }];
  let accum = '';
  for (let i = 1; i < parts.length; i++) {
    accum += '/' + parts[i];
    breadcrumb.push({ name: parts[i], path: `/uploads${accum}` });
  }
  return breadcrumb;
}

export async function listDirectory(params: {
  path?: string;
  search?: string;
  globalSearch?: boolean;
  sortBy?: SortOption;
  filterType?: FilterOption;
} = {}): Promise<{
  currentPath: string;
  parentPath: string | null;
  currentFolder: UploadFolderRecord | null;
  folders: UploadFolderRecord[];
  files: UploadFileRecord[];
  breadcrumb: Array<{ name: string; path: string }>;
  allFoldersCount: number;
  allFilesCount: number;
  storageDriver: string;
  maxUploadMb: number;
}> {
  const safePath = normalizeFolderPath(params.path);
  const { folders, files } = await fetchAllFoldersAndFiles();
  const cfg = getStorageConfig();

  const currentFolder =
    safePath === '/uploads'
      ? null
      : folders.find((f) => f.path === safePath) || null;

  const query = String(params.search || '').trim().toLowerCase();
  const useGlobal = Boolean(params.globalSearch && query.length > 0);
  const filterType = params.filterType || 'all';
  const sortBy = params.sortBy || 'name_asc';

  // Compute item counts per folder
  const folderItemCounts = new Map<string, number>();
  for (const f of folders) {
    if (f.parentId) {
      folderItemCounts.set(f.parentId, (folderItemCounts.get(f.parentId) || 0) + 1);
    }
  }
  for (const file of files) {
    folderItemCounts.set(file.folderId, (folderItemCounts.get(file.folderId) || 0) + 1);
  }

  let visibleFolders = folders
    .filter((f) => {
      if (useGlobal) return true;
      if (safePath === '/uploads') return f.parentId === null;
      return currentFolder ? f.parentId === currentFolder.id : false;
    })
    .map((f) => ({ ...f, itemCount: folderItemCounts.get(f.id) || 0 }));

  let visibleFiles = files.filter((file) => {
    if (useGlobal) return true;
    if (safePath === '/uploads') return file.folderId === 'root';
    return currentFolder ? file.folderId === currentFolder.id : false;
  });

  if (query) {
    visibleFolders = visibleFolders.filter(
      (f) => f.name.toLowerCase().includes(query) || f.path.toLowerCase().includes(query)
    );
    visibleFiles = visibleFiles.filter(
      (f) =>
        f.displayName.toLowerCase().includes(query) ||
        f.originalFilename.toLowerCase().includes(query) ||
        f.extension.toLowerCase().includes(query) ||
        (f.folderPath || '').toLowerCase().includes(query)
    );
  }

  if (filterType === 'folders') {
    visibleFiles = [];
  } else if (filterType !== 'all') {
    visibleFolders = [];
    visibleFiles = visibleFiles.filter((f) => classifyFileCategory(f) === filterType);
  }

  const sortFolders = (a: UploadFolderRecord, b: UploadFolderRecord) => {
    if (sortBy === 'name_desc') return b.name.localeCompare(a.name);
    if (sortBy === 'newest') return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    if (sortBy === 'oldest') return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
    return a.name.localeCompare(b.name);
  };

  const sortFiles = (a: UploadFileRecord, b: UploadFileRecord) => {
    switch (sortBy) {
      case 'name_desc':
        return b.displayName.localeCompare(a.displayName);
      case 'newest':
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      case 'oldest':
        return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
      case 'largest':
        return b.size - a.size;
      case 'smallest':
        return a.size - b.size;
      default:
        return a.displayName.localeCompare(b.displayName);
    }
  };

  visibleFolders.sort(sortFolders);
  visibleFiles.sort(sortFiles);

  const breadcrumb = buildBreadcrumb(safePath);
  const parentPath = breadcrumb.length > 1 ? breadcrumb[breadcrumb.length - 2].path : null;

  return {
    currentPath: safePath,
    parentPath,
    currentFolder,
    folders: visibleFolders,
    files: visibleFiles,
    breadcrumb,
    allFoldersCount: folders.length,
    allFilesCount: files.length,
    storageDriver: cfg.driver === 's3' ? 'S3 Object Storage' : 'Persistent Volume Storage',
    maxUploadMb: Math.round(cfg.maxFileSizeBytes / (1024 * 1024)),
  };
}

export async function listAllFoldersFlat(): Promise<UploadFolderRecord[]> {
  const { folders } = await fetchAllFoldersAndFiles();
  return [...folders].sort((a, b) => a.path.localeCompare(b.path));
}

export async function getFileById(fileId: string): Promise<UploadFileRecord | null> {
  const { files } = await fetchAllFoldersAndFiles();
  return files.find((f) => f.id === fileId) || null;
}

export async function getFileByPublicPath(urlPath: string): Promise<UploadFileRecord | null> {
  const clean = '/' + String(urlPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  const { files } = await fetchAllFoldersAndFiles();
  return files.find((f) => f.publicUrl === clean || `/${f.storageKey}` === clean) || null;
}

export async function createFolder(params: {
  name: string;
  parentPath?: string;
  createdBy?: string;
}): Promise<UploadFolderRecord> {
  const slug = sanitizeFolderSlug(params.name);
  if (!slug) {
    throw new Error('Folder name must contain valid letters, numbers, hyphens, or underscores.');
  }

  const parentNormalized = normalizeFolderPath(params.parentPath);
  const { usingDb, folders } = await fetchAllFoldersAndFiles();

  let parentFolder: UploadFolderRecord | null = null;
  if (parentNormalized !== '/uploads') {
    parentFolder = folders.find((f) => f.path === parentNormalized) || null;
    if (!parentFolder) {
      throw new Error(`Parent folder "${parentNormalized}" does not exist.`);
    }
  }

  const targetPath = parentNormalized === '/uploads' ? `/uploads/${slug}` : `${parentNormalized}/${slug}`;
  if (folders.some((f) => f.path === targetPath || (f.parentId === (parentFolder?.id || null) && f.slug === slug))) {
    throw new Error(`Folder "${slug}" already exists in this directory.`);
  }

  const nowIso = new Date().toISOString();
  const newFolder: UploadFolderRecord = {
    id: `fld_${crypto.randomBytes(6).toString('hex')}`,
    name: slug,
    slug,
    path: targetPath,
    parentId: parentFolder?.id || null,
    isSystem: false,
    createdBy: params.createdBy || 'admin',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        `INSERT INTO upload_folders (id, name, slug, path, parentId, isSystem, createdBy, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, 0, ?, NOW(3), NOW(3))`,
        [newFolder.id, newFolder.name, newFolder.slug, newFolder.path, newFolder.parentId, newFolder.createdBy]
      );
    }
  }

  const catalog = readCatalogSnapshot();
  catalog.folders.push(newFolder);
  writeCatalogSnapshot(catalog);

  return newFolder;
}

export async function renameFolder(params: {
  folderId: string;
  newName: string;
}): Promise<UploadFolderRecord> {
  const newSlug = sanitizeFolderSlug(params.newName);
  if (!newSlug) {
    throw new Error('Invalid folder name.');
  }

  const { usingDb, folders } = await fetchAllFoldersAndFiles();
  const target = folders.find((f) => f.id === params.folderId);
  if (!target) {
    throw new Error('Folder not found.');
  }
  if (target.slug === newSlug) return target;

  const parentFolder = target.parentId ? folders.find((f) => f.id === target.parentId) : null;
  const newPath = parentFolder ? `${parentFolder.path}/${newSlug}` : `/uploads/${newSlug}`;

  if (folders.some((f) => f.id !== target.id && (f.path === newPath || (f.parentId === target.parentId && f.slug === newSlug)))) {
    throw new Error(`A folder named "${newSlug}" already exists in this directory.`);
  }

  const oldPathPrefix = `${target.path}/`;
  const nowIso = new Date().toISOString();

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        'UPDATE upload_folders SET name = ?, slug = ?, path = ?, updatedAt = NOW(3) WHERE id = ?',
        [newSlug, newSlug, newPath, target.id]
      );
      const descendants = folders.filter((f) => f.path.startsWith(oldPathPrefix));
      for (const child of descendants) {
        const updatedChildPath = newPath + child.path.slice(target.path.length);
        await pool.query('UPDATE upload_folders SET path = ?, updatedAt = NOW(3) WHERE id = ?', [
          updatedChildPath,
          child.id,
        ]);
      }
    }
  }

  const catalog = readCatalogSnapshot();
  for (const f of catalog.folders) {
    if (f.id === target.id) {
      f.name = newSlug;
      f.slug = newSlug;
      f.path = newPath;
      f.updatedAt = nowIso;
    } else if (f.path.startsWith(oldPathPrefix)) {
      f.path = newPath + f.path.slice(target.path.length);
      f.updatedAt = nowIso;
    }
  }
  writeCatalogSnapshot(catalog);

  return {
    ...target,
    name: newSlug,
    slug: newSlug,
    path: newPath,
    updatedAt: nowIso,
  };
}

export async function moveFolder(params: {
  folderId: string;
  targetParentPath: string;
}): Promise<UploadFolderRecord> {
  const { usingDb, folders } = await fetchAllFoldersAndFiles();
  const source = folders.find((f) => f.id === params.folderId);
  if (!source) throw new Error('Source folder not found.');

  const destParentPath = normalizeFolderPath(params.targetParentPath);
  let destParent: UploadFolderRecord | null = null;
  if (destParentPath !== '/uploads') {
    destParent = folders.find((f) => f.path === destParentPath) || null;
    if (!destParent) throw new Error('Destination parent folder not found.');
  }

  if (destParent && (destParent.id === source.id || destParent.path.startsWith(`${source.path}/`))) {
    throw new Error('Cannot move a folder inside itself or one of its subfolders.');
  }

  const newPath = destParent ? `${destParent.path}/${source.slug}` : `/uploads/${source.slug}`;
  if (newPath === source.path) return source;

  if (folders.some((f) => f.id !== source.id && f.path === newPath)) {
    throw new Error(`Destination already contains a folder named "${source.slug}".`);
  }

  const oldPathPrefix = `${source.path}/`;
  const nowIso = new Date().toISOString();

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        'UPDATE upload_folders SET parentId = ?, path = ?, updatedAt = NOW(3) WHERE id = ?',
        [destParent?.id || null, newPath, source.id]
      );
      const descendants = folders.filter((f) => f.path.startsWith(oldPathPrefix));
      for (const child of descendants) {
        const updatedChildPath = newPath + child.path.slice(source.path.length);
        await pool.query('UPDATE upload_folders SET path = ?, updatedAt = NOW(3) WHERE id = ?', [
          updatedChildPath,
          child.id,
        ]);
      }
    }
  }

  const catalog = readCatalogSnapshot();
  for (const f of catalog.folders) {
    if (f.id === source.id) {
      f.parentId = destParent?.id || null;
      f.path = newPath;
      f.updatedAt = nowIso;
    } else if (f.path.startsWith(oldPathPrefix)) {
      f.path = newPath + f.path.slice(source.path.length);
      f.updatedAt = nowIso;
    }
  }
  writeCatalogSnapshot(catalog);

  return {
    ...source,
    parentId: destParent?.id || null,
    path: newPath,
    updatedAt: nowIso,
  };
}

export async function copyFolder(params: {
  folderId: string;
  targetParentPath: string;
  copiedBy?: string;
}): Promise<UploadFolderRecord> {
  const { folders, files } = await fetchAllFoldersAndFiles();
  const source = folders.find((f) => f.id === params.folderId);
  if (!source) throw new Error('Source folder not found.');

  const destParentPath = normalizeFolderPath(params.targetParentPath);
  if (destParentPath === source.path || destParentPath.startsWith(`${source.path}/`)) {
    throw new Error('Cannot copy a folder into itself or a subfolder.');
  }

  let candidateSlug = source.slug;
  let counter = 1;
  while (
    folders.some(
      (f) => f.path === (destParentPath === '/uploads' ? `/uploads/${candidateSlug}` : `${destParentPath}/${candidateSlug}`)
    )
  ) {
    candidateSlug = `${source.slug}-copy${counter > 1 ? `-${counter}` : ''}`;
    counter += 1;
  }

  const createdRoot = await createFolder({
    name: candidateSlug,
    parentPath: destParentPath,
    createdBy: params.copiedBy,
  });

  // Recursively copy files & direct child folders
  const directFiles = files.filter((f) => f.folderId === source.id);
  for (const file of directFiles) {
    await copyFile({ fileId: file.id, targetFolderPath: createdRoot.path, copiedBy: params.copiedBy });
  }

  const directChildren = folders.filter((f) => f.parentId === source.id);
  for (const child of directChildren) {
    await copyFolder({ folderId: child.id, targetParentPath: createdRoot.path, copiedBy: params.copiedBy });
  }

  return createdRoot;
}

export async function findFileReferences(file: UploadFileRecord): Promise<AssetReferenceInfo[]> {
  const refs: AssetReferenceInfo[] = [];
  const needles = new Set<string>([
    file.publicUrl,
    file.storageKey.startsWith('images/') || file.storageKey.startsWith('uploads/')
      ? `/${file.storageKey}`
      : '',
  ].filter(Boolean));

  const scanString = (moduleName: string, recordTitle: string, fieldName: string, text?: string | null) => {
    if (!text) return;
    for (const needle of Array.from(needles)) {
      if (text.includes(needle)) {
        refs.push({ module: moduleName, recordTitle, field: fieldName });
        return;
      }
    }
  };

  const pool = getDbPool();
  if (pool) {
    try {
      const [services]: any = await pool.query('SELECT title, featuredImage, fullDescription FROM services');
      for (const s of services || []) {
        scanString('Services', s.title, 'image/description', `${s.featuredImage || ''} ${s.fullDescription || ''}`);
      }
      const [internships]: any = await pool.query('SELECT title, image, companyLogo, description FROM internships');
      for (const i of internships || []) {
        scanString('Internships', i.title, 'image/brochure', `${i.image || ''} ${i.companyLogo || ''} ${i.description || ''}`);
      }
      const [projects]: any = await pool.query('SELECT title, thumbnail, images, fullDescription FROM projects');
      for (const p of projects || []) {
        scanString('Portfolio', p.title, 'thumbnail/images', `${p.thumbnail || ''} ${p.images || ''} ${p.fullDescription || ''}`);
      }
      const [blogs]: any = await pool.query('SELECT title, featuredImage, content FROM blog_posts');
      for (const b of blogs || []) {
        scanString('Blog', b.title, 'featuredImage/content', `${b.featuredImage || ''} ${b.content || ''}`);
      }
      const [testimonials]: any = await pool.query('SELECT clientName, avatarUrl FROM testimonials');
      for (const t of testimonials || []) {
        scanString('Testimonials', t.clientName, 'avatarUrl', t.avatarUrl);
      }
      const [settings]: any = await pool.query('SELECT companyName, logoUrl FROM site_settings');
      for (const st of settings || []) {
        scanString('Site Settings', st.companyName, 'logoUrl', st.logoUrl);
      }
    } catch {}
  }

  // Also scan JSON stores & hardcoded data modules
  const storeFiles = [
    { file: 'data/services-snapshot.json', label: 'Services Catalogue' },
    { file: 'data/internships-store.json', label: 'Internships Store' },
    { file: 'data/phase2-store.json', label: 'CMS Store (Gallery/Slider/Clients/About)' },
    { file: 'data/phase3-store.json', label: 'Project Settings & Banners' },
    { file: 'data/company-pages-store.json', label: 'Company Pages' },
    { file: 'data/management-store.json', label: 'Products & Portfolio Store' },
  ];

  for (const sf of storeFiles) {
    try {
      const abs = path.join(process.cwd(), sf.file);
      if (fs.existsSync(abs)) {
        const content = fs.readFileSync(abs, 'utf-8');
        for (const needle of Array.from(needles)) {
          if (content.includes(needle)) {
            if (!refs.some((r) => r.module === sf.label)) {
              refs.push({ module: sf.label, recordTitle: path.basename(sf.file), field: 'assetUrl' });
            }
          }
        }
      }
    } catch {}
  }

  return refs;
}

export async function getFolderDetails(folderId: string): Promise<{
  folder: UploadFolderRecord;
  subfolderCount: number;
  fileCount: number;
  totalSize: number;
  formattedSize: string;
  referencedFilesCount: number;
}> {
  const { folders, files } = await fetchAllFoldersAndFiles();
  const folder = folders.find((f) => f.id === folderId);
  if (!folder) throw new Error('Folder not found.');

  const descFolders = folders.filter((f) => f.path.startsWith(`${folder.path}/`));
  const descFolderIds = new Set([folder.id, ...descFolders.map((f) => f.id)]);
  const descFiles = files.filter((f) => descFolderIds.has(f.folderId));
  const totalSize = descFiles.reduce((acc, f) => acc + (Number(f.size) || 0), 0);

  let referencedFilesCount = 0;
  for (const file of descFiles.slice(0, 25)) {
    const refs = await findFileReferences(file);
    if (refs.length > 0) referencedFilesCount += 1;
  }

  return {
    folder,
    subfolderCount: descFolders.length,
    fileCount: descFiles.length,
    totalSize,
    formattedSize: formatFileSize(totalSize),
    referencedFilesCount,
  };
}

export async function deleteFolder(params: {
  folderId: string;
  force?: boolean;
}): Promise<{
  success: boolean;
  requiresConfirmation?: boolean;
  blockedByReferences?: boolean;
  error?: string;
  subfolderCount?: number;
  fileCount?: number;
  references?: AssetReferenceInfo[];
}> {
  const { usingDb, folders, files } = await fetchAllFoldersAndFiles();
  const target = folders.find((f) => f.id === params.folderId);
  if (!target) {
    return { success: false, error: 'Folder not found.' };
  }

  const descFolders = folders.filter((f) => f.path.startsWith(`${target.path}/`));
  const descIds = new Set([target.id, ...descFolders.map((f) => f.id)]);
  const descFiles = files.filter((f) => descIds.has(f.folderId));

  if ((descFolders.length > 0 || descFiles.length > 0) && !params.force) {
    return {
      success: false,
      requiresConfirmation: true,
      subfolderCount: descFolders.length,
      fileCount: descFiles.length,
      error: `Folder "${target.name}" is not empty (${descFolders.length} subfolder(s), ${descFiles.length} file(s)). Confirm to permanently delete it and its contents.`,
    };
  }

  // Check active website references inside the folder before deleting
  const allRefs: AssetReferenceInfo[] = [];
  for (const file of descFiles) {
    const refs = await findFileReferences(file);
    allRefs.push(...refs);
  }
  if (allRefs.length > 0 && !params.force) {
    return {
      success: false,
      blockedByReferences: true,
      references: allRefs,
      error: `"${target.name}" has ${allRefs.length} file reference(s) used by active website modules (e.g. ${allRefs[0].module}). Confirm delete to physically remove these files and clean references.`,
    };
  }

  for (const file of descFiles) {
    if (params.force) {
      await clearFileReferences(file);
    }
    await deleteStorageObject(file.storageDriver, file.storageKey);
  }

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      for (const file of descFiles) {
        await pool.query('DELETE FROM upload_files WHERE id = ?', [file.id]);
      }
      // Delete deepest children first
      const sortedDesc = [...descFolders].sort((a, b) => b.path.length - a.path.length);
      for (const df of sortedDesc) {
        await pool.query('DELETE FROM upload_folders WHERE id = ?', [df.id]);
      }
      await pool.query('DELETE FROM upload_folders WHERE id = ?', [target.id]);
    }
  }

  const catalog = readCatalogSnapshot();
  catalog.files = catalog.files.filter((f) => !descIds.has(f.folderId));
  catalog.folders = catalog.folders.filter((f) => !descIds.has(f.id));
  writeCatalogSnapshot(catalog);

  return { success: true };
}

export async function uploadBufferFile(params: {
  buffer: Buffer;
  originalFilename: string;
  mimeType?: string;
  folderPath?: string;
  visibility?: 'public' | 'private';
  uploadedBy?: string;
  autoRenameDuplicate?: boolean;
  imageOnly?: boolean;
}): Promise<UploadFileRecord> {
  const validation = validateAndSanitizeUpload({
    filename: params.originalFilename,
    mimeType: params.mimeType,
    buffer: params.buffer,
    imageOnly: params.imageOnly,
  });

  if (!validation.valid || !validation.buffer || !validation.safeFilename || !validation.extension) {
    throw new Error(validation.error || 'Invalid file upload.');
  }

  const safeFolderPath = normalizeFolderPath(params.folderPath);
  const { usingDb, folders, files } = await fetchAllFoldersAndFiles();

  let folder = folders.find((f) => f.path === safeFolderPath) || null;
  if (!folder && safeFolderPath !== '/uploads') {
    // Auto-create top-level module folder if referenced cleanly
    const parts = safeFolderPath.split('/').filter(Boolean);
    if (parts.length === 2 && parts[0] === 'uploads') {
      folder = await createFolder({ name: parts[1], parentPath: '/uploads', createdBy: params.uploadedBy });
    }
  }
  const folderId = folder ? folder.id : 'fld_banner-meta';
  const resolvedFolderPath = folder ? folder.path : '/uploads/banner-meta';

  let displayName = validation.safeFilename;
  const duplicateInFolder = () =>
    files.some(
      (f) => f.folderId === folderId && f.displayName.toLowerCase() === displayName.toLowerCase()
    );

  if (duplicateInFolder()) {
    if (!params.autoRenameDuplicate) {
      throw new Error(`A file named "${displayName}" already exists in "${resolvedFolderPath}".`);
    }
    const base = displayName.slice(0, -(validation.extension.length + 1));
    let n = 1;
    while (duplicateInFolder()) {
      displayName = `${base}-${n}.${validation.extension}`;
      n += 1;
    }
  }

  const fileId = `med_${crypto.randomBytes(8).toString('hex')}`;
  const folderSlug = (folder?.slug || 'general').replace(/[^a-z0-9_-]/g, '-');
  const storageKey = `${folderSlug}/${fileId}-${displayName}`;
  const visibility: 'public' | 'private' = params.visibility === 'private' ? 'private' : 'public';
  const publicUrl = `/media/${fileId}`;

  const stored = await putStorageObject({
    storageKey,
    buffer: validation.buffer,
    contentType: validation.canonicalMimeType || 'application/octet-stream',
  });

  const nowIso = new Date().toISOString();
  const record: UploadFileRecord = {
    id: fileId,
    folderId,
    folderPath: resolvedFolderPath,
    displayName,
    originalFilename: validation.safeFilename,
    storageKey: stored.storageKey,
    storageDriver: stored.storageDriver,
    publicUrl,
    mimeType: validation.canonicalMimeType || 'application/octet-stream',
    extension: validation.extension,
    size: validation.buffer.length,
    formattedSize: formatFileSize(validation.buffer.length),
    visibility,
    checksum: validation.checksum || null,
    uploadedBy: params.uploadedBy || 'admin',
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      try {
        await pool.query(
          `INSERT INTO upload_files
           (id, folderId, displayName, originalFilename, storageKey, storageDriver, publicUrl, mimeType, extension, size, visibility, checksum, uploadedBy, createdAt, updatedAt)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(3), NOW(3))`,
          [
            record.id,
            record.folderId,
            record.displayName,
            record.originalFilename,
            record.storageKey,
            record.storageDriver,
            record.publicUrl,
            record.mimeType,
            record.extension,
            record.size,
            record.visibility,
            record.checksum,
            record.uploadedBy,
          ]
        );
      } catch (dbErr) {
        // Cleanup orphaned storage object if DB registration fails
        await deleteStorageObject(stored.storageDriver, stored.storageKey);
        throw dbErr;
      }
    }
  }

  const catalog = readCatalogSnapshot();
  catalog.files.push(record);
  writeCatalogSnapshot(catalog);

  return record;
}

export async function renameFile(params: {
  fileId: string;
  newName: string;
}): Promise<UploadFileRecord> {
  const { usingDb, files } = await fetchAllFoldersAndFiles();
  const current = files.find((f) => f.id === params.fileId);
  if (!current) throw new Error('File not found.');

  let cleaned = sanitizeDisplayFilename(params.newName);
  if (!cleaned) throw new Error('Invalid file name.');
  if (!cleaned.includes('.') && current.extension) {
    cleaned = `${cleaned}.${current.extension}`;
  }

  if (
    files.some(
      (f) => f.id !== current.id && f.folderId === current.folderId && f.displayName.toLowerCase() === cleaned.toLowerCase()
    )
  ) {
    throw new Error(`A file named "${cleaned}" already exists in this folder.`);
  }

  const nowIso = new Date().toISOString();
  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        'UPDATE upload_files SET displayName = ?, updatedAt = NOW(3) WHERE id = ?',
        [cleaned, current.id]
      );
    }
  }

  const catalog = readCatalogSnapshot();
  for (const f of catalog.files) {
    if (f.id === current.id) {
      f.displayName = cleaned;
      f.updatedAt = nowIso;
    }
  }
  writeCatalogSnapshot(catalog);

  return {
    ...current,
    displayName: cleaned,
    updatedAt: nowIso,
  };
}

export async function moveFile(params: {
  fileId: string;
  targetFolderPath: string;
}): Promise<UploadFileRecord> {
  const destPath = normalizeFolderPath(params.targetFolderPath);
  const { usingDb, folders, files } = await fetchAllFoldersAndFiles();
  const current = files.find((f) => f.id === params.fileId);
  if (!current) throw new Error('File not found.');

  const destFolder = folders.find((f) => f.path === destPath);
  if (!destFolder) throw new Error(`Destination folder "${destPath}" not found.`);
  if (destFolder.id === current.folderId) return current;

  if (
    files.some(
      (f) => f.id !== current.id && f.folderId === destFolder.id && f.displayName.toLowerCase() === current.displayName.toLowerCase()
    )
  ) {
    throw new Error(`A file named "${current.displayName}" already exists in "${destFolder.name}".`);
  }

  const nowIso = new Date().toISOString();
  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query(
        'UPDATE upload_files SET folderId = ?, updatedAt = NOW(3) WHERE id = ?',
        [destFolder.id, current.id]
      );
    }
  }

  const catalog = readCatalogSnapshot();
  for (const f of catalog.files) {
    if (f.id === current.id) {
      f.folderId = destFolder.id;
      f.folderPath = destFolder.path;
      f.updatedAt = nowIso;
    }
  }
  writeCatalogSnapshot(catalog);

  return {
    ...current,
    folderId: destFolder.id,
    folderPath: destFolder.path,
    updatedAt: nowIso,
  };
}

export async function copyFile(params: {
  fileId: string;
  targetFolderPath: string;
  copiedBy?: string;
}): Promise<UploadFileRecord> {
  const destPath = normalizeFolderPath(params.targetFolderPath);
  const current = await getFileById(params.fileId);
  if (!current) throw new Error('Source file not found.');

  const bytes = await readStorageObject(current.storageDriver, current.storageKey);
  if (!bytes) {
    throw new Error('Source file binary content could not be read from storage.');
  }

  return uploadBufferFile({
    buffer: bytes,
    originalFilename: current.displayName,
    mimeType: current.mimeType,
    folderPath: destPath,
    visibility: current.visibility,
    uploadedBy: params.copiedBy,
    autoRenameDuplicate: true,
  });
}

export async function replaceFileContent(params: {
  fileId: string;
  buffer: Buffer;
  originalFilename: string;
  mimeType?: string;
  uploadedBy?: string;
}): Promise<UploadFileRecord> {
  const current = await getFileById(params.fileId);
  if (!current) throw new Error('Target file not found.');

  const currentExt = (current.extension || '').toLowerCase();
  const isImageTarget = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(currentExt);
  const validation = validateAndSanitizeUpload({
    filename: params.originalFilename,
    mimeType: params.mimeType,
    buffer: params.buffer,
    imageOnly: isImageTarget,
  });

  if (!validation.valid || !validation.buffer || !validation.extension) {
    throw new Error(validation.error || 'Invalid replacement file.');
  }

  const suffix = crypto.randomBytes(4).toString('hex');
  const folderSlug = (current.folderPath || 'uploads').split('/').pop() || 'general';
  const nextStorageKey = `${folderSlug}/${current.id}-${suffix}.${validation.extension}`;

  const stored = await putStorageObject({
    storageKey: nextStorageKey,
    buffer: validation.buffer,
    contentType: validation.canonicalMimeType || current.mimeType,
  });

  const { usingDb } = await fetchAllFoldersAndFiles();
  const nowIso = new Date().toISOString();

  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      try {
        await pool.query(
          `UPDATE upload_files
           SET originalFilename = ?, storageKey = ?, storageDriver = ?, mimeType = ?, extension = ?, size = ?, checksum = ?, uploadedBy = ?, updatedAt = NOW(3)
           WHERE id = ?`,
          [
            validation.safeFilename || current.displayName,
            stored.storageKey,
            stored.storageDriver,
            validation.canonicalMimeType || current.mimeType,
            validation.extension,
            validation.buffer.length,
            validation.checksum || null,
            params.uploadedBy || 'admin',
            current.id,
          ]
        );
      } catch (dbErr) {
        await deleteStorageObject(stored.storageDriver, stored.storageKey);
        throw dbErr;
      }
    }
  }

  // Delete replaced storage object safely (never delete bundled static public/images unless explicitly local/s3)
  if (current.storageKey !== stored.storageKey) {
    await deleteStorageObject(current.storageDriver, current.storageKey);
  }

  const updatedRecord: UploadFileRecord = {
    ...current,
    originalFilename: validation.safeFilename || current.displayName,
    storageKey: stored.storageKey,
    storageDriver: stored.storageDriver,
    mimeType: validation.canonicalMimeType || current.mimeType,
    extension: validation.extension,
    size: validation.buffer.length,
    formattedSize: formatFileSize(validation.buffer.length),
    checksum: validation.checksum || null,
    uploadedBy: params.uploadedBy || current.uploadedBy,
    updatedAt: nowIso,
  };

  const catalog = readCatalogSnapshot();
  catalog.files = catalog.files.map((f) => (f.id === current.id ? updatedRecord : f));
  writeCatalogSnapshot(catalog);

  return updatedRecord;
}

export async function deleteFile(params: {
  fileId: string;
  force?: boolean;
}): Promise<{
  success: boolean;
  inUse?: boolean;
  references?: AssetReferenceInfo[];
  clearedReferences?: number;
  error?: string;
}> {
  const current = await getFileById(params.fileId);
  if (!current) {
    return { success: false, error: 'File not found.' };
  }

  const references = await findFileReferences(current);
  if (references.length > 0 && !params.force) {
    return {
      success: false,
      inUse: true,
      references,
      error: `File "${current.displayName}" is referenced in ${references[0].module} (${references[0].recordTitle}). Confirm delete to remove the file from its location and clear those references.`,
    };
  }

  let clearedReferences = 0;
  if (references.length > 0 && params.force) {
    clearedReferences = await clearFileReferences(current);
  }

  await deleteStorageObject(current.storageDriver, current.storageKey);

  const { usingDb } = await fetchAllFoldersAndFiles();
  if (usingDb) {
    const pool = getDbPool();
    if (pool) {
      await pool.query('DELETE FROM upload_files WHERE id = ?', [current.id]);
    }
  }

  const catalog = readCatalogSnapshot();
  catalog.files = catalog.files.filter((f) => f.id !== current.id);
  writeCatalogSnapshot(catalog);

  return { success: true, clearedReferences };
}

function collectDiskFilesRecursive(
  dirPath: string,
  baseRoot: string,
  results: Array<{ absPath: string; relPath: string; stat: fs.Stats }>
): void {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('_') || entry.name.startsWith('.')) continue;
    const abs = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collectDiskFilesRecursive(abs, baseRoot, results);
    } else if (entry.isFile()) {
      const rel = path.relative(baseRoot, abs).replace(/\\/g, '/');
      results.push({ absPath: abs, relPath: rel, stat: fs.statSync(abs) });
    }
  }
}

export async function scanAndIndexExistingAssets(
  options: { dryRun?: boolean } = { dryRun: true }
): Promise<AssetMigrationReport> {
  const dryRun = options.dryRun !== false;
  const cfg = getStorageConfig();
  const hasDb = await ensureUploadTablesInDb();

  // Read existing folders and files directly without recursing into ensureSystemFoldersAndAssetsInitialized
  let folders: UploadFolderRecord[] = [];
  let files: UploadFileRecord[] = [];
  let usingDb = false;

  if (hasDb) {
    const pool = getDbPool();
    if (pool) {
      try {
        const [fRows]: any = await pool.query('SELECT * FROM upload_folders');
        const [fileRows]: any = await pool.query('SELECT * FROM upload_files');
        folders = (fRows || []).map(formatDbFolder);
        files = (fileRows || []).map((r: any) => formatDbFile(r));
        usingDb = true;
      } catch {}
    }
  }

  if (!usingDb) {
    const catalog = readCatalogSnapshot();
    folders = catalog.folders;
    files = catalog.files;
  }

  const folderBySlug = new Map<string, UploadFolderRecord>();
  for (const f of folders) {
    if (!f.parentId) folderBySlug.set(f.slug, f);
  }

  const existingKeys = new Set(files.map((f) => f.storageKey));
  const existingPublicUrls = new Set(files.map((f) => f.publicUrl));

  const publicRoot = path.resolve(process.cwd(), 'public');
  const candidates: Array<{
    absPath: string;
    stat: fs.Stats;
    storageKey: string;
    storageDriver: StorageDriver;
    publicUrl: string;
    targetFolderSlug: string;
    displayName: string;
  }> = [];

  // 1. Scan public/images/* (about, ceo, technologies, logo.png) & favicons
  const publicImagesDir = path.join(publicRoot, 'images');
  const imageFiles: Array<{ absPath: string; relPath: string; stat: fs.Stats }> = [];
  collectDiskFilesRecursive(publicImagesDir, publicRoot, imageFiles);

  for (const img of imageFiles) {
    const segs = img.relPath.split('/'); // e.g. ['images','about','about-banner.svg']
    const subDir = segs.length > 2 ? segs[1].toLowerCase() : '';
    const mappedFolder = PUBLIC_SUBFOLDER_TO_ROOT[subDir] || 'banner-meta';
    candidates.push({
      absPath: img.absPath,
      stat: img.stat,
      storageKey: img.relPath,
      storageDriver: 'public_asset',
      publicUrl: `/${img.relPath}`,
      targetFolderSlug: mappedFolder,
      displayName: path.basename(img.relPath),
    });
  }

  for (const fav of ['favicon.png', 'favicon.ico']) {
    const abs = path.join(publicRoot, fav);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
      candidates.push({
        absPath: abs,
        stat: fs.statSync(abs),
        storageKey: fav,
        storageDriver: 'public_asset',
        publicUrl: `/${fav}`,
        targetFolderSlug: 'banner-meta',
        displayName: fav,
      });
    }
  }

  // 2. Scan public/uploads/* (internships, services, etc.)
  const publicUploadsDir = path.join(publicRoot, 'uploads');
  const uploadFiles: Array<{ absPath: string; relPath: string; stat: fs.Stats }> = [];
  collectDiskFilesRecursive(publicUploadsDir, publicRoot, uploadFiles);

  for (const up of uploadFiles) {
    const segs = up.relPath.split('/'); // ['uploads','internships','banner-...']
    const subDir = segs.length > 2 ? segs[1].toLowerCase() : 'banner-meta';
    const mappedFolder = PUBLIC_SUBFOLDER_TO_ROOT[subDir] || 'banner-meta';
    candidates.push({
      absPath: up.absPath,
      stat: up.stat,
      storageKey: up.relPath,
      storageDriver: 'public_asset',
      publicUrl: `/${up.relPath}`,
      targetFolderSlug: mappedFolder,
      displayName: path.basename(up.relPath),
    });
  }

  let alreadyIndexedCount = 0;
  const newlyIndexed: AssetMigrationReport['newlyIndexed'] = [];
  const catalog = readCatalogSnapshot();

  for (const cand of candidates) {
    if (existingKeys.has(cand.storageKey) || existingPublicUrls.has(cand.publicUrl)) {
      alreadyIndexedCount += 1;
      continue;
    }

    const folder = folderBySlug.get(cand.targetFolderSlug) || folderBySlug.get('banner-meta') || folders[0];
    if (!folder) continue;

    const ext = path.extname(cand.displayName).replace('.', '').toLowerCase() || 'dat';
    const mimeType = getCanonicalMimeType(ext);
    const id = `med_${crypto.createHash('sha1').update(cand.storageKey).digest('hex').slice(0, 16)}`;
    const modifiedIso = cand.stat.mtime.toISOString();

    newlyIndexed.push({
      folderPath: folder.path,
      filename: cand.displayName,
      publicUrl: cand.publicUrl,
      size: cand.stat.size,
    });

    if (!dryRun) {
      let checksum: string | null = null;
      try {
        checksum = crypto.createHash('sha256').update(fs.readFileSync(cand.absPath)).digest('hex');
      } catch {}

      let finalDisplayName = cand.displayName;
      if (files.some((f) => f.folderId === folder.id && f.displayName.toLowerCase() === finalDisplayName.toLowerCase())) {
        const base = finalDisplayName.slice(0, -(ext.length + 1));
        finalDisplayName = `${base}-${id.slice(-4)}.${ext}`;
      }

      const rec: UploadFileRecord = {
        id,
        folderId: folder.id,
        folderPath: folder.path,
        displayName: finalDisplayName,
        originalFilename: cand.displayName,
        storageKey: cand.storageKey,
        storageDriver: cand.storageDriver,
        publicUrl: cand.publicUrl,
        mimeType,
        extension: ext,
        size: cand.stat.size,
        formattedSize: formatFileSize(cand.stat.size),
        visibility: 'public',
        checksum,
        uploadedBy: 'migration-indexer',
        createdAt: modifiedIso,
        updatedAt: modifiedIso,
      };

      files.push(rec);
      existingKeys.add(rec.storageKey);
      existingPublicUrls.add(rec.publicUrl);

      if (usingDb) {
        const pool = getDbPool();
        if (pool) {
          await pool.query(
            `INSERT IGNORE INTO upload_files
             (id, folderId, displayName, originalFilename, storageKey, storageDriver, publicUrl, mimeType, extension, size, visibility, checksum, uploadedBy, createdAt, updatedAt)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'public', ?, 'migration-indexer', ?, ?)`,
            [
              rec.id,
              rec.folderId,
              rec.displayName,
              rec.originalFilename,
              rec.storageKey,
              rec.storageDriver,
              rec.publicUrl,
              rec.mimeType,
              rec.extension,
              rec.size,
              rec.checksum,
              cand.stat.mtime,
              cand.stat.mtime,
            ]
          );
        }
      }

      if (!catalog.files.some((f) => f.storageKey === rec.storageKey)) {
        catalog.files.push(rec);
      }
    }
  }

  if (!dryRun) {
    catalog.initializedAssets = true;
    writeCatalogSnapshot(catalog);
  }

  // Report missing referenced local assets in JSON stores / DB instead of generating fake files
  const missingMap = new Map<string, string>();
  const storeSources = [
    'data/phase3-store.json',
    'data/internships-store.json',
    'data/services-snapshot.json',
    'data/company-pages-store.json',
    'data/management-store.json',
  ];

  for (const relStore of storeSources) {
    try {
      const absStore = path.join(process.cwd(), relStore);
      if (!fs.existsSync(absStore)) continue;
      const content = fs.readFileSync(absStore, 'utf-8');
      const matches = content.match(/(?:\/uploads|\/images)\/[A-Za-z0-9._\-\/]+/g) || [];
      for (const m of matches) {
        if (m.length <= 9) continue; // ignore bare '/uploads/'
        const diskPath = path.join(publicRoot, m.replace(/^\/+/, ''));
        const existsInPublic = fs.existsSync(diskPath) && fs.statSync(diskPath).isFile();
        const existsInCatalog = existingPublicUrls.has(m);
        if (!existsInPublic && !existsInCatalog && !missingMap.has(m)) {
          missingMap.set(m, relStore);
        }
      }
    } catch {}
  }

  return {
    dryRun,
    storageDriver: cfg.driver === 's3' ? 's3' : 'local-volume',
    volumeRoot: cfg.volumeRoot,
    physicalFilesScanned: candidates.length,
    alreadyIndexedCount,
    newlyIndexedCount: newlyIndexed.length,
    newlyIndexed,
    missingReferencedFiles: Array.from(missingMap.entries()).map(([url, source]) => ({ url, source })),
  };
}

function stripNeedleFromJsonValue(val: unknown, needles: Set<string>): { value: unknown; changed: boolean; count: number } {
  if (typeof val === 'string') {
    for (const needle of Array.from(needles)) {
      if (val === needle) {
        return { value: '', changed: true, count: 1 };
      }
      if (val.includes(needle)) {
        return { value: val.split(needle).join(''), changed: true, count: 1 };
      }
    }
    return { value: val, changed: false, count: 0 };
  }
  if (Array.isArray(val)) {
    let changed = false;
    let count = 0;
    const nextArr: unknown[] = [];
    for (const item of val) {
      if (typeof item === 'string' && needles.has(item)) {
        changed = true;
        count += 1;
        continue;
      }
      const res = stripNeedleFromJsonValue(item, needles);
      if (res.changed) {
        changed = true;
        count += res.count;
      }
      nextArr.push(res.value);
    }
    return { value: nextArr, changed, count };
  }
  if (val && typeof val === 'object') {
    let changed = false;
    let count = 0;
    const nextObj: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      const res = stripNeedleFromJsonValue(v, needles);
      if (res.changed) {
        changed = true;
        count += res.count;
      }
      nextObj[k] = res.value;
    }
    return { value: nextObj, changed, count };
  }
  return { value: val, changed: false, count: 0 };
}

async function clearNeedlesAcrossApp(needles: Set<string>): Promise<number> {
  if (needles.size === 0) return 0;
  let clearedCount = 0;

  const pool = getDbPool();
  if (pool) {
    try {
      for (const needle of Array.from(needles)) {
        const [sRes]: any = await pool.query('UPDATE services SET featuredImage = NULL WHERE featuredImage = ?', [needle]);
        clearedCount += Number(sRes?.affectedRows || 0);
        const [i1]: any = await pool.query('UPDATE internships SET image = NULL WHERE image = ?', [needle]);
        clearedCount += Number(i1?.affectedRows || 0);
        const [i2]: any = await pool.query('UPDATE internships SET companyLogo = NULL WHERE companyLogo = ?', [needle]);
        clearedCount += Number(i2?.affectedRows || 0);
        const [p1]: any = await pool.query('UPDATE projects SET thumbnail = NULL WHERE thumbnail = ?', [needle]);
        clearedCount += Number(p1?.affectedRows || 0);
        const [b1]: any = await pool.query('UPDATE blog_posts SET featuredImage = NULL WHERE featuredImage = ?', [needle]);
        clearedCount += Number(b1?.affectedRows || 0);
        const [t1]: any = await pool.query('UPDATE testimonials SET avatarUrl = NULL WHERE avatarUrl = ?', [needle]);
        clearedCount += Number(t1?.affectedRows || 0);
        const [st1]: any = await pool.query('UPDATE site_settings SET logoUrl = NULL WHERE logoUrl = ?', [needle]);
        clearedCount += Number(st1?.affectedRows || 0);
      }
    } catch {}
  }

  const storeFiles = [
    'data/services-snapshot.json',
    'data/internships-store.json',
    'data/phase2-store.json',
    'data/phase3-store.json',
    'data/company-pages-store.json',
    'data/management-store.json',
  ];

  for (const rel of storeFiles) {
    try {
      const abs = path.join(process.cwd(), rel);
      if (!fs.existsSync(abs)) continue;
      const raw = fs.readFileSync(abs, 'utf-8');
      if (!Array.from(needles).some((n) => raw.includes(n))) continue;
      const parsed = JSON.parse(raw);
      const cleaned = stripNeedleFromJsonValue(parsed, needles);
      if (cleaned.changed) {
        fs.writeFileSync(abs, JSON.stringify(cleaned.value, null, 2), 'utf-8');
        clearedCount += cleaned.count;
      }
    } catch {}
  }

  return clearedCount;
}

export async function clearFileReferences(file: UploadFileRecord): Promise<number> {
  const needles = new Set<string>(
    [
      file.publicUrl,
      file.storageKey.startsWith('images/') || file.storageKey.startsWith('uploads/')
        ? `/${file.storageKey.replace(/\\/g, '/')}`
        : '',
    ].filter(Boolean)
  );
  return clearNeedlesAcrossApp(needles);
}

function checkPhysicalFileExistsOnDisk(file: UploadFileRecord): boolean {
  const cfg = getStorageConfig();
  if (file.storageDriver === 's3') return true;
  if (file.storageDriver === 'public_asset') {
    const publicRoot = path.resolve(process.cwd(), 'public');
    try {
      const abs = resolveSafePathUnder(publicRoot, file.storageKey);
      return fs.existsSync(abs) && fs.statSync(abs).isFile();
    } catch {
      return false;
    }
  }
  try {
    const abs = resolveSafePathUnder(cfg.volumeRoot, file.storageKey);
    if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return true;
  } catch {}
  try {
    const legacy = resolveSafePathUnder(cfg.publicUploadsRoot, file.storageKey);
    if (fs.existsSync(legacy) && fs.statSync(legacy).isFile()) return true;
  } catch {}
  return false;
}

export async function resolveImagesAndSync(): Promise<{
  indexedCount: number;
  prunedCount: number;
  clearedBrokenRefs: number;
  brokenUrls: string[];
}> {
  const scanReport = await scanAndIndexExistingAssets({ dryRun: false });
  const { usingDb, files } = await fetchAllFoldersAndFiles();

  const deadFiles = files.filter((f) => !checkPhysicalFileExistsOnDisk(f));
  const deadIds = new Set(deadFiles.map((f) => f.id));

  if (deadFiles.length > 0) {
    if (usingDb) {
      const pool = getDbPool();
      if (pool) {
        for (const df of deadFiles) {
          await pool.query('DELETE FROM upload_files WHERE id = ?', [df.id]).catch(() => {});
        }
      }
    }
    const catalog = readCatalogSnapshot();
    catalog.files = catalog.files.filter((f) => !deadIds.has(f.id));
    writeCatalogSnapshot(catalog);
  }

  const survivingUrls = new Set(
    files.filter((f) => !deadIds.has(f.id)).map((f) => f.publicUrl)
  );
  const publicRoot = path.resolve(process.cwd(), 'public');

  const brokenNeedles = new Set<string>();
  const storeSources = [
    'data/services-snapshot.json',
    'data/internships-store.json',
    'data/phase2-store.json',
    'data/phase3-store.json',
    'data/company-pages-store.json',
    'data/management-store.json',
  ];

  const checkLocalUrlBroken = (url: string): boolean => {
    if (!url || url.length <= 8) return false;
    if (url.startsWith('/media/')) {
      return !survivingUrls.has(url);
    }
    if (url.startsWith('/images/') || url.startsWith('/uploads/')) {
      try {
        const diskPath = resolveSafePathUnder(publicRoot, url.replace(/^\/+/, ''));
        if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) return false;
      } catch {}
      return !survivingUrls.has(url);
    }
    return false;
  };

  for (const rel of storeSources) {
    try {
      const abs = path.join(process.cwd(), rel);
      if (!fs.existsSync(abs)) continue;
      const content = fs.readFileSync(abs, 'utf-8');
      const matches = content.match(/(?:\/media|\/uploads|\/images)\/[A-Za-z0-9._\-\/]+/g) || [];
      for (const m of matches) {
        if (checkLocalUrlBroken(m)) brokenNeedles.add(m);
      }
    } catch {}
  }

  const pool = getDbPool();
  if (pool) {
    try {
      const queries = [
        'SELECT featuredImage AS url FROM services WHERE featuredImage IS NOT NULL',
        'SELECT image AS url FROM internships WHERE image IS NOT NULL',
        'SELECT companyLogo AS url FROM internships WHERE companyLogo IS NOT NULL',
        'SELECT thumbnail AS url FROM projects WHERE thumbnail IS NOT NULL',
        'SELECT featuredImage AS url FROM blog_posts WHERE featuredImage IS NOT NULL',
        'SELECT avatarUrl AS url FROM testimonials WHERE avatarUrl IS NOT NULL',
        'SELECT logoUrl AS url FROM site_settings WHERE logoUrl IS NOT NULL',
      ];
      for (const q of queries) {
        const [rows]: any = await pool.query(q);
        for (const row of rows || []) {
          const u = String(row?.url || '').trim();
          if (checkLocalUrlBroken(u)) brokenNeedles.add(u);
        }
      }
    } catch {}
  }

  const clearedBrokenRefs = await clearNeedlesAcrossApp(brokenNeedles);

  return {
    indexedCount: scanReport.newlyIndexedCount,
    prunedCount: deadFiles.length,
    clearedBrokenRefs,
    brokenUrls: Array.from(brokenNeedles),
  };
}
