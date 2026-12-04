import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type StorageDriver = 'local' | 's3' | 'public_asset';

export interface StorageConfig {
  driver: 'local' | 's3';
  volumeRoot: string;
  publicUploadsRoot: string;
  publicImagesRoot: string;
  maxFileSizeBytes: number;
  s3?: {
    endpoint: string;
    region: string;
    bucket: string;
    accessKeyId: string;
    secretAccessKey: string;
    publicBaseUrl?: string;
    forcePathStyle: boolean;
  };
}

const BLOCKED_EXTENSIONS = new Set([
  'php', 'phtml', 'php3', 'php4', 'php5', 'phar',
  'exe', 'bat', 'cmd', 'sh', 'bash', 'ps1', 'msi', 'dll', 'so', 'dylib',
  'cgi', 'pl', 'py', 'rb', 'jsp', 'asp', 'aspx', 'cfm',
  'html', 'htm', 'xhtml', 'shtml',
  'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'vbs', 'vbe', 'jse', 'wsf', 'wsh',
  'scr', 'com', 'pif', 'jar', 'war', 'hta', 'svgz',
]);

const ALLOWED_EXTENSION_MIME: Record<string, string[]> = {
  jpg: ['image/jpeg', 'image/pjpeg'],
  jpeg: ['image/jpeg', 'image/pjpeg'],
  png: ['image/png'],
  webp: ['image/webp'],
  gif: ['image/gif'],
  svg: ['image/svg+xml', 'text/xml', 'application/xml'],
  ico: ['image/x-icon', 'image/vnd.microsoft.icon'],
  avif: ['image/avif'],
  pdf: ['application/pdf'],
  doc: ['application/msword', 'application/octet-stream'],
  docx: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/zip', 'application/octet-stream'],
  xls: ['application/vnd.ms-excel', 'application/octet-stream'],
  xlsx: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/zip', 'application/octet-stream'],
  ppt: ['application/vnd.ms-powerpoint', 'application/octet-stream'],
  pptx: ['application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/zip', 'application/octet-stream'],
  txt: ['text/plain'],
  csv: ['text/csv', 'text/plain', 'application/vnd.ms-excel'],
  rtf: ['application/rtf', 'text/rtf'],
  mp4: ['video/mp4'],
  webm: ['video/webm'],
  mov: ['video/quicktime'],
  m4v: ['video/x-m4v', 'video/mp4'],
};

const CANONICAL_MIME_BY_EXT: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
  avif: 'image/avif',
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  txt: 'text/plain; charset=utf-8',
  csv: 'text/csv; charset=utf-8',
  rtf: 'application/rtf',
  mp4: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  m4v: 'video/x-m4v',
};

export const IMAGE_ONLY_EXTENSIONS = new Set([
  'jpg',
  'jpeg',
  'png',
  'webp',
  'gif',
  'svg',
  'ico',
  'avif',
]);

export const MAX_IMAGE_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export function getStorageConfig(): StorageConfig {
  const maxMb = Number(process.env.UPLOAD_MAX_FILE_SIZE_MB || 5);
  const maxFileSizeBytes = (Number.isFinite(maxMb) && maxMb > 0 ? Math.min(maxMb, 25) : 5) * 1024 * 1024;

  const hasS3Creds = Boolean(
    process.env.S3_BUCKET &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY
  );
  const useS3 = process.env.STORAGE_DRIVER === 's3' || (process.env.STORAGE_DRIVER !== 'local' && hasS3Creds);

  const explicitDir = (process.env.UPLOADS_STORAGE_DIR || '').trim();
  const railwayMount = (process.env.RAILWAY_VOLUME_MOUNT_PATH || '').trim();
  const volumeRoot = explicitDir
    ? path.resolve(explicitDir)
    : railwayMount
    ? path.resolve(railwayMount, 'uploads')
    : path.resolve(process.cwd(), 'storage', 'uploads');

  return {
    driver: useS3 && hasS3Creds ? 's3' : 'local',
    volumeRoot,
    publicUploadsRoot: path.resolve(process.cwd(), 'public', 'uploads'),
    publicImagesRoot: path.resolve(process.cwd(), 'public', 'images'),
    maxFileSizeBytes,
    ...(useS3 && hasS3Creds
      ? {
          s3: {
            endpoint: (
              process.env.S3_ENDPOINT ||
              `https://s3.${process.env.S3_REGION || 'us-east-1'}.amazonaws.com`
            ).replace(/\/+$/, ''),
            region: process.env.S3_REGION || 'us-east-1',
            bucket: process.env.S3_BUCKET!,
            accessKeyId: process.env.S3_ACCESS_KEY_ID!,
            secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
            publicBaseUrl: process.env.S3_PUBLIC_URL?.replace(/\/+$/, ''),
            forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
          },
        }
      : {}),
  };
}

export function ensureLocalStorageDirectories(): void {
  const cfg = getStorageConfig();
  if (!fs.existsSync(cfg.volumeRoot)) {
    fs.mkdirSync(cfg.volumeRoot, { recursive: true });
  }
}

export function resolveSafePathUnder(rootDir: string, relativeKey: string): string {
  const normalizedRel = String(relativeKey || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '');
  if (!normalizedRel || normalizedRel.includes('..') || normalizedRel.includes('\0')) {
    throw new Error('Invalid storage path');
  }
  const resolvedRoot = path.resolve(rootDir);
  const resolvedTarget = path.resolve(resolvedRoot, normalizedRel);
  const rootWithSep = resolvedRoot.endsWith(path.sep) ? resolvedRoot : resolvedRoot + path.sep;
  if (resolvedTarget !== resolvedRoot && !resolvedTarget.startsWith(rootWithSep)) {
    throw new Error('Path traversal attempt blocked');
  }
  return resolvedTarget;
}

export function sanitizeFolderSlug(input: string): string {
  const raw = String(input || '').trim().toLowerCase();
  if (!raw || raw.includes('..') || raw.includes('/') || raw.includes('\\') || raw.includes('\0')) {
    return '';
  }
  return raw
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/(^-|-$)+/g, '')
    .slice(0, 80);
}

export function sanitizeDisplayFilename(input: string): string {
  const base = path.basename(String(input || '').replace(/\\/g, '/')).replace(/\0/g, '').trim();
  if (!base || base === '.' || base === '..') return '';
  const cleaned = base
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/(^-|-$)/g, '');
  return cleaned.slice(0, 180);
}

export function getCanonicalMimeType(ext: string, fallback = 'application/octet-stream'): string {
  return CANONICAL_MIME_BY_EXT[ext.toLowerCase()] || fallback;
}

export function formatFileSize(bytes: number): string {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  const kb = n / 1024;
  if (kb < 1024) return `${kb.toFixed(kb >= 100 ? 0 : 1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(mb >= 10 ? 1 : 2)} MB`;
}

export function sanitizeSvgContent(rawSvg: string): { safe: boolean; sanitized?: Buffer; reason?: string } {
  const lower = rawSvg.toLowerCase();
  if (!lower.includes('<svg')) {
    return { safe: false, reason: 'File does not contain valid SVG markup.' };
  }
  if (
    /<script[\s>]/i.test(rawSvg) ||
    /javascript\s*:/i.test(rawSvg) ||
    /vbscript\s*:/i.test(rawSvg) ||
    /on[a-z]+\s*=/i.test(rawSvg) ||
    /<foreignobject[\s>]/i.test(rawSvg) ||
    /<iframe[\s>]/i.test(rawSvg) ||
    /<embed[\s>]/i.test(rawSvg) ||
    /<object[\s>]/i.test(rawSvg)
  ) {
    return { safe: false, reason: 'Potentially unsafe SVG content (scripts or inline handlers) was rejected.' };
  }
  return { safe: true, sanitized: Buffer.from(rawSvg, 'utf-8') };
}

function hasExecutableSignature(buf: Buffer): boolean {
  if (buf.length >= 2 && buf[0] === 0x4d && buf[1] === 0x5a) return true; // MZ (Windows PE)
  if (buf.length >= 4 && buf[0] === 0x7f && buf[1] === 0x45 && buf[2] === 0x4c && buf[3] === 0x46) return true; // ELF
  if (buf.length >= 2 && buf[0] === 0x23 && buf[1] === 0x21) return true; // #! shebang script
  return false;
}

function verifyMagicBytes(ext: string, buf: Buffer): { valid: boolean; sanitizedBuffer?: Buffer; reason?: string } {
  if (buf.length === 0) {
    return { valid: false, reason: 'Uploaded file is empty (0 bytes).' };
  }
  if (hasExecutableSignature(buf)) {
    return { valid: false, reason: 'Executable file signatures are prohibited.' };
  }

  switch (ext) {
    case 'png': {
      const ok =
        buf.length >= 8 &&
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47 &&
        buf[4] === 0x0d &&
        buf[5] === 0x0a &&
        buf[6] === 0x1a &&
        buf[7] === 0x0a;
      return ok ? { valid: true } : { valid: false, reason: 'Invalid PNG file signature.' };
    }
    case 'jpg':
    case 'jpeg': {
      const ok = buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
      return ok ? { valid: true } : { valid: false, reason: 'Invalid JPEG file signature.' };
    }
    case 'gif': {
      const header = buf.subarray(0, 6).toString('ascii');
      return header === 'GIF87a' || header === 'GIF89a'
        ? { valid: true }
        : { valid: false, reason: 'Invalid GIF file signature.' };
    }
    case 'webp': {
      const ok =
        buf.length >= 12 &&
        buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
        buf.subarray(8, 12).toString('ascii') === 'WEBP';
      return ok ? { valid: true } : { valid: false, reason: 'Invalid WebP file signature.' };
    }
    case 'ico': {
      const ok = buf.length >= 4 && buf[0] === 0x00 && buf[1] === 0x00 && (buf[2] === 0x01 || buf[2] === 0x02) && buf[3] === 0x00;
      return ok ? { valid: true } : { valid: false, reason: 'Invalid ICO file signature.' };
    }
    case 'avif': {
      const box = buf.subarray(4, 16).toString('ascii');
      return box.includes('ftyp') ? { valid: true } : { valid: false, reason: 'Invalid AVIF file signature.' };
    }
    case 'pdf': {
      const head = buf.subarray(0, 16).toString('latin1');
      return head.includes('%PDF-') ? { valid: true } : { valid: false, reason: 'Invalid PDF file signature.' };
    }
    case 'docx':
    case 'xlsx':
    case 'pptx': {
      const ok = buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && (buf[2] === 0x03 || buf[2] === 0x05);
      return ok ? { valid: true } : { valid: false, reason: `Invalid ${ext.toUpperCase()} archive signature.` };
    }
    case 'doc':
    case 'xls':
    case 'ppt': {
      const isOle = buf.length >= 8 && buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0;
      const isRtf = buf.subarray(0, 5).toString('ascii') === '{\\rtf';
      return isOle || isRtf ? { valid: true } : { valid: false, reason: `Invalid ${ext.toUpperCase()} document signature.` };
    }
    case 'rtf': {
      return buf.subarray(0, 5).toString('ascii') === '{\\rtf'
        ? { valid: true }
        : { valid: false, reason: 'Invalid RTF file signature.' };
    }
    case 'mp4':
    case 'mov':
    case 'm4v': {
      const head = buf.subarray(4, 16).toString('ascii');
      const ok = head.includes('ftyp') || head.includes('moov') || head.includes('wide');
      return ok ? { valid: true } : { valid: false, reason: `Invalid ${ext.toUpperCase()} video signature.` };
    }
    case 'webm': {
      const ok = buf.length >= 4 && buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
      return ok ? { valid: true } : { valid: false, reason: 'Invalid WebM video signature.' };
    }
    case 'svg': {
      const res = sanitizeSvgContent(buf.toString('utf-8'));
      return res.safe
        ? { valid: true, sanitizedBuffer: res.sanitized }
        : { valid: false, reason: res.reason };
    }
    case 'txt':
    case 'csv': {
      if (buf.includes(0x00)) {
        return { valid: false, reason: 'Binary content is not allowed in text/CSV files.' };
      }
      return { valid: true };
    }
    default:
      return { valid: false, reason: `Unsupported file extension ".${ext}".` };
  }
}

export function validateAndSanitizeUpload(input: {
  filename: string;
  mimeType?: string;
  buffer: Buffer;
  imageOnly?: boolean;
}): {
  valid: boolean;
  error?: string;
  safeFilename?: string;
  extension?: string;
  canonicalMimeType?: string;
  buffer?: Buffer;
  checksum?: string;
} {
  const cfg = getStorageConfig();
  const safeFilename = sanitizeDisplayFilename(input.filename);
  if (!safeFilename) {
    return { valid: false, error: 'Invalid filename.' };
  }

  // Detect double-extension tricks like shell.php.jpg -> check all inner segments against BLOCKED_EXTENSIONS?
  // Note: allow dots in normal filenames (e.g. aarnik.v2.png), block actual executable final ext or .php.*
  const segments = safeFilename.toLowerCase().split('.');
  if (segments.length < 2) {
    return { valid: false, error: 'Filename must include a valid file extension.' };
  }
  const ext = segments[segments.length - 1];
  if (BLOCKED_EXTENSIONS.has(ext) || segments.slice(0, -1).some((seg) => ['php', 'phtml', 'exe', 'bat', 'sh', 'jsp', 'asp', 'aspx'].includes(seg))) {
    return { valid: false, error: `Security policy blocks "${ext}" or executable filenames.` };
  }

  if (input.imageOnly && !IMAGE_ONLY_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      error: `Only image files (png, jpg, jpeg, webp, gif, svg, ico, avif) are allowed. Received ".${ext}".`,
    };
  }

  const allowedMimes = ALLOWED_EXTENSION_MIME[ext];
  if (!allowedMimes) {
    return { valid: false, error: `Unsupported file type ".${ext}".` };
  }

  const effectiveMaxBytes = input.imageOnly
    ? Math.min(cfg.maxFileSizeBytes, MAX_IMAGE_FILE_SIZE_BYTES)
    : cfg.maxFileSizeBytes;

  if (input.buffer.length > effectiveMaxBytes) {
    const maxMb = (effectiveMaxBytes / (1024 * 1024)).toFixed(0);
    return { valid: false, error: `File exceeds maximum allowed upload limit of ${maxMb} MB.` };
  }

  const normalizedDeclaredMime = String(input.mimeType || '').split(';')[0].trim().toLowerCase();
  if (
    normalizedDeclaredMime &&
    normalizedDeclaredMime !== 'application/octet-stream' &&
    !allowedMimes.includes(normalizedDeclaredMime)
  ) {
    // Allow minor alias mismatches only if magic bytes match cleanly, except HTML/JS
    if (
      normalizedDeclaredMime.includes('html') ||
      normalizedDeclaredMime.includes('javascript') ||
      normalizedDeclaredMime.includes('x-msdownload') ||
      normalizedDeclaredMime.includes('x-php')
    ) {
      return { valid: false, error: `Disallowed MIME type "${normalizedDeclaredMime}".` };
    }
  }

  const sig = verifyMagicBytes(ext, input.buffer);
  if (!sig.valid) {
    return { valid: false, error: sig.reason || 'File content does not match its extension.' };
  }

  const finalBuf = sig.sanitizedBuffer || input.buffer;
  const checksum = crypto.createHash('sha256').update(finalBuf).digest('hex');

  return {
    valid: true,
    safeFilename,
    extension: ext,
    canonicalMimeType: getCanonicalMimeType(ext, allowedMimes[0]),
    buffer: finalBuf,
    checksum,
  };
}

// ==========================================
// AWS SigV4 S3-Compatible Client
// ==========================================

function sha256Hex(data: string | Buffer): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function hmacSha256(key: string | Buffer, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data).digest();
}

function buildS3RequestInfo(
  method: 'GET' | 'PUT' | 'DELETE',
  objectKey: string,
  contentType?: string,
  payload?: Buffer
): { url: string; headers: Record<string, string> } {
  const cfg = getStorageConfig();
  if (!cfg.s3) throw new Error('S3 storage configuration is incomplete');
  const { endpoint, region, bucket, accessKeyId, secretAccessKey, forcePathStyle } = cfg.s3;

  const cleanKey = objectKey.replace(/^\/+/, '');
  const encodedKey = cleanKey.split('/').map((seg) => encodeURIComponent(seg)).join('/');

  const endpointUrl = new URL(endpoint);
  const host = forcePathStyle ? endpointUrl.host : `${bucket}.${endpointUrl.host}`;
  const canonicalUri = forcePathStyle ? `/${encodeURIComponent(bucket)}/${encodedKey}` : `/${encodedKey}`;
  const fullUrl = `${endpointUrl.protocol}//${host}${canonicalUri}`;

  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = payload ? sha256Hex(payload) : sha256Hex('');

  const headersToSign: Record<string, string> = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  if (contentType) {
    headersToSign['content-type'] = contentType;
  }

  const sortedKeys = Object.keys(headersToSign).sort();
  const canonicalHeaders = sortedKeys.map((k) => `${k}:${headersToSign[k]}\n`).join('');
  const signedHeaders = sortedKeys.join(';');

  const canonicalRequest = [
    method,
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/s3/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, 's3');
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  return {
    url: fullUrl,
    headers: {
      ...headersToSign,
      Authorization: authorization,
    },
  };
}

export async function putStorageObject(params: {
  storageKey: string;
  buffer: Buffer;
  contentType: string;
}): Promise<{ storageDriver: 'local' | 's3'; storageKey: string }> {
  const cfg = getStorageConfig();

  if (cfg.driver === 's3' && cfg.s3) {
    const reqInfo = buildS3RequestInfo('PUT', params.storageKey, params.contentType, params.buffer);
    const res = await fetch(reqInfo.url, {
      method: 'PUT',
      headers: reqInfo.headers,
      body: new Uint8Array(params.buffer),
    });
    if (!res.ok) {
      const errText = await res.text().catch(() => res.statusText);
      throw new Error(`S3 upload failed (${res.status}): ${errText}`);
    }
    return { storageDriver: 's3', storageKey: params.storageKey };
  }

  ensureLocalStorageDirectories();
  const absPath = resolveSafePathUnder(cfg.volumeRoot, params.storageKey);
  await fs.promises.mkdir(path.dirname(absPath), { recursive: true });
  await fs.promises.writeFile(absPath, params.buffer);
  return { storageDriver: 'local', storageKey: params.storageKey };
}

export async function readStorageObject(
  storageDriver: StorageDriver | string,
  storageKey: string
): Promise<Buffer | null> {
  const cfg = getStorageConfig();

  if (storageDriver === 's3' && cfg.s3) {
    const reqInfo = buildS3RequestInfo('GET', storageKey);
    const res = await fetch(reqInfo.url, { method: 'GET', headers: reqInfo.headers });
    if (!res.ok) return null;
    const arr = await res.arrayBuffer();
    return Buffer.from(arr);
  }

  if (storageDriver === 'public_asset') {
    const publicRoot = path.resolve(process.cwd(), 'public');
    try {
      const absPath = resolveSafePathUnder(publicRoot, storageKey);
      if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
        return await fs.promises.readFile(absPath);
      }
    } catch {}
    return null;
  }

  // Primary local persistent volume
  try {
    const absPath = resolveSafePathUnder(cfg.volumeRoot, storageKey);
    if (fs.existsSync(absPath) && fs.statSync(absPath).isFile()) {
      return await fs.promises.readFile(absPath);
    }
  } catch {}

  // Legacy fallback inside public/uploads if key matches
  try {
    const legacyPath = resolveSafePathUnder(cfg.publicUploadsRoot, storageKey);
    if (fs.existsSync(legacyPath) && fs.statSync(legacyPath).isFile()) {
      return await fs.promises.readFile(legacyPath);
    }
  } catch {}

  return null;
}

export async function deleteStorageObject(
  storageDriver: StorageDriver | string,
  storageKey: string
): Promise<void> {
  const cfg = getStorageConfig();

  if (storageDriver === 's3' && cfg.s3) {
    const reqInfo = buildS3RequestInfo('DELETE', storageKey);
    await fetch(reqInfo.url, { method: 'DELETE', headers: reqInfo.headers }).catch(() => {});
    return;
  }

  if (storageDriver === 'local') {
    try {
      const absPath = resolveSafePathUnder(cfg.volumeRoot, storageKey);
      if (fs.existsSync(absPath)) {
        await fs.promises.unlink(absPath);
      }
    } catch {}
    try {
      const legacyPath = resolveSafePathUnder(cfg.publicUploadsRoot, storageKey);
      if (fs.existsSync(legacyPath)) {
        await fs.promises.unlink(legacyPath);
      }
    } catch {}
    return;
  }

  // Physically delete managed public_asset files inside public/uploads/* or public/images/*
  const normalizedKey = storageKey.replace(/\\/g, '/').replace(/^\/+/, '');
  if (
    storageDriver === 'public_asset' &&
    (normalizedKey.startsWith('uploads/') || normalizedKey.startsWith('images/'))
  ) {
    try {
      const publicRoot = path.resolve(process.cwd(), 'public');
      const absPath = resolveSafePathUnder(publicRoot, normalizedKey);
      if (fs.existsSync(absPath)) {
        await fs.promises.unlink(absPath);
      }
    } catch {}
  }
}

// ==========================================
// In-Memory Sliding Window Rate Limiter
// ==========================================

const globalRateLimits = globalThis as unknown as {
  __rateLimitBuckets?: Map<string, number[]>;
};

export function checkRateLimit(
  bucketKey: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  if (!globalRateLimits.__rateLimitBuckets) {
    globalRateLimits.__rateLimitBuckets = new Map();
  }
  const now = Date.now();
  const cutoff = now - windowMs;
  const existing = (globalRateLimits.__rateLimitBuckets.get(bucketKey) || []).filter((ts) => ts > cutoff);

  if (existing.length >= maxRequests) {
    const oldest = existing[0] || now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    globalRateLimits.__rateLimitBuckets.set(bucketKey, existing);
    return { allowed: false, retryAfterSeconds };
  }

  existing.push(now);
  globalRateLimits.__rateLimitBuckets.set(bucketKey, existing);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function getClientIpFromHeaders(headersList: Headers): string {
  const fwd = headersList.get('x-forwarded-for');
  if (fwd) {
    return fwd.split(',')[0].trim();
  }
  return headersList.get('x-real-ip') || '127.0.0.1';
}
