import fs from 'fs';
import os from 'os';
import path from 'path';
import type { ServiceData, ServiceFAQItem } from './types';
import referenceServices from './reference-services.json';

const PRIMARY_SNAPSHOT_FILE = path.join(process.cwd(), 'data', 'services-snapshot.json');
const TMP_SNAPSHOT_FILE = path.join(os.tmpdir(), 'aarnik-services-snapshot.json');

export interface ServiceRedirectSnapshot {
  entityId: number;
  oldSlug: string;
  newSlug: string;
}

export interface ServiceSnapshotStore {
  version: 1;
  source: 'database' | 'seed';
  updatedAt: string;
  services: ServiceData[];
  redirects: ServiceRedirectSnapshot[];
}

export class DatabaseUnavailableError extends Error {
  statusCode: number;
  code: string;

  constructor(
    message = 'Database connection unavailable. Please verify that your MySQL server is running and try again.'
  ) {
    super(message);
    this.name = 'DatabaseUnavailableError';
    this.statusCode = 503;
    this.code = 'DB_UNAVAILABLE';
  }
}

export function isDatabaseUnavailableError(err: any): boolean {
  if (!err) return false;
  if (err instanceof DatabaseUnavailableError || err?.name === 'DatabaseUnavailableError') {
    return true;
  }

  const code = String(err?.code || '').toUpperCase();
  const msg = String(err?.message || '').toLowerCase();
  const name = String(err?.name || '');

  if (
    [
      'DB_UNAVAILABLE',
      'P1000',
      'P1001',
      'P1002',
      'P1003',
      'P1008',
      'P1017',
      'ECONNREFUSED',
      'ECONNRESET',
      'ETIMEDOUT',
      'EHOSTUNREACH',
      'ENOTFOUND',
      'EPIPE',
      'PROTOCOL_CONNECTION_LOST',
      'ER_CON_COUNT_ERROR',
      'ER_ACCESS_DENIED_ERROR',
    ].includes(code)
  ) {
    return true;
  }

  if (name === 'PrismaClientInitializationError') {
    return true;
  }

  return (
    msg.includes("can't reach database server") ||
    msg.includes('server has closed the connection') ||
    msg.includes('connection lost') ||
    msg.includes('econnrefused') ||
    msg.includes('econnreset') ||
    msg.includes('etimedout') ||
    msg.includes('too many connections') ||
    msg.includes('1040') ||
    msg.includes('database connection unavailable')
  );
}

export function isUniqueConstraintError(err: any): boolean {
  if (!err) return false;
  const code = String(err?.code || '').toUpperCase();
  const errno = Number(err?.errno);
  const msg = String(err?.message || '').toLowerCase();
  return (
    code === 'P2002' ||
    code === 'ER_DUP_ENTRY' ||
    errno === 1062 ||
    msg.includes('unique constraint') ||
    msg.includes('duplicate entry')
  );
}

export function categorizeSnapshotService(svc: {
  category?: string | null;
  subtitle?: string | null;
  title?: string | null;
}): 'web' | 'mobile' | 'marketing' {
  const explicitCat = (svc.category || svc.subtitle || '').trim().toLowerCase();
  if (explicitCat === 'web' || explicitCat === 'web development') return 'web';
  if (explicitCat === 'mobile' || explicitCat === 'mobile development') return 'mobile';
  if (explicitCat === 'marketing' || explicitCat === 'digital marketing') return 'marketing';

  const combined = `${svc.category || ''} ${svc.subtitle || ''} ${svc.title || ''}`.toLowerCase();
  if (
    combined.includes('mobile') ||
    combined.includes('flutter') ||
    combined.includes('android') ||
    combined.includes('ios') ||
    combined.includes('react native') ||
    combined.includes('ionic')
  ) {
    return 'mobile';
  }
  if (
    combined.includes('marketing') ||
    combined.includes('seo') ||
    combined.includes('smm') ||
    combined.includes('social media') ||
    combined.includes('advertising') ||
    combined.includes('ppc')
  ) {
    return 'marketing';
  }
  return 'web';
}

function parseListField(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((v) => String(v)).filter(Boolean);
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((v) => String(v)).filter(Boolean);
        }
      } catch {
        // Fallback to newline split
      }
    }
    return trimmed
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeSingleService(raw: any): ServiceData {
  let parsed: any = {};
  if (typeof raw?.fullDescription === 'string' && raw.fullDescription.trim().startsWith('{')) {
    try {
      parsed = JSON.parse(raw.fullDescription);
    } catch {
      parsed = {};
    }
  }

  const category = raw?.category || parsed.category || raw?.subtitle || 'Web';
  const name = raw?.name || parsed.name || raw?.title || 'Service';
  const feature = raw?.feature || parsed.feature || raw?.banner || parsed.banner || raw?.featuredImage || '';
  const banner = raw?.banner || parsed.banner || feature;
  const faqs: ServiceFAQItem[] = Array.isArray(raw?.faqs)
    ? raw.faqs
    : Array.isArray(parsed.faqs)
    ? parsed.faqs
    : [];

  return {
    id: Number(raw?.id) || 0,
    slug: String(raw?.slug || '').trim().toLowerCase(),
    title: name,
    name,
    subtitle: category || raw?.subtitle || '',
    category,
    shortDescription: raw?.shortDescription || parsed.metaDescription || '',
    fullDescription:
      typeof raw?.fullDescription === 'string'
        ? raw.fullDescription
        : JSON.stringify(parsed || {}),
    icon: raw?.icon || 'Code',
    featuredImage: feature || raw?.featuredImage || '',
    banner,
    feature,
    image1: raw?.image1 ?? parsed.image1 ?? '',
    image2: raw?.image2 ?? parsed.image2 ?? '',
    metaTitle: raw?.metaTitle || parsed.metaTitle || name,
    metaDescription: raw?.metaDescription || parsed.metaDescription || raw?.shortDescription || '',
    metaKeywords: raw?.metaKeywords ?? parsed.metaKeywords ?? '',
    section1: raw?.section1 ?? parsed.section1 ?? '',
    section2: raw?.section2 ?? parsed.section2 ?? '',
    section3: raw?.section3 ?? parsed.section3 ?? '',
    section4: raw?.section4 ?? parsed.section4 ?? '',
    section5: raw?.section5 ?? parsed.section5 ?? '',
    fullDescriptionText: raw?.fullDescriptionText ?? parsed.section1 ?? '',
    faqs,
    faqCount: faqs.length,
    benefits: parseListField(raw?.benefits),
    features: parseListField(raw?.features),
    order: Number(raw?.order ?? raw?.sequence ?? 0) || 0,
    sequence: Number(raw?.sequence ?? raw?.order ?? 0) || 0,
    isPublished: raw?.isPublished !== undefined ? Boolean(raw.isPublished) : true,
    assignedCategory: categorizeSnapshotService({ category, subtitle: raw?.subtitle, title: name }),
  };
}

export function normalizeSnapshotServices(services: any[]): ServiceData[] {
  const seenIds = new Set<number>();
  const seenSlugs = new Set<string>();
  const normalized: ServiceData[] = [];

  for (const raw of services || []) {
    const svc = normalizeSingleService(raw);
    if (!svc.slug) continue;
    if (svc.id > 0 && seenIds.has(svc.id)) continue;
    if (seenSlugs.has(svc.slug)) continue;
    if (svc.id > 0) seenIds.add(svc.id);
    seenSlugs.add(svc.slug);
    normalized.push(svc);
  }

  return normalized.sort((a, b) => (a.order - b.order) || (a.id - b.id));
}

function normalizeSnapshotRedirects(redirects: any[]): ServiceRedirectSnapshot[] {
  const map = new Map<string, ServiceRedirectSnapshot>();
  for (const item of redirects || []) {
    const oldSlug = String(item?.oldSlug || '').trim().toLowerCase();
    const newSlug = String(item?.newSlug || '').trim().toLowerCase();
    const entityId = Number(item?.entityId) || 0;
    if (!oldSlug || !newSlug || oldSlug === newSlug) continue;
    map.set(oldSlug, { entityId, oldSlug, newSlug });
  }
  return Array.from(map.values()).sort((a, b) => a.oldSlug.localeCompare(b.oldSlug));
}

function getInitialSeedSnapshot(): ServiceSnapshotStore {
  return {
    version: 1,
    source: 'seed',
    updatedAt: new Date().toISOString(),
    services: normalizeSnapshotServices(referenceServices as any[]),
    redirects: [],
  };
}

const globalSnapshotState = globalThis as unknown as {
  __serviceSnapshotCache?: {
    filePath: string;
    mtimeMs: number;
    size: number;
    store: ServiceSnapshotStore;
  };
  __serviceSnapshotPayloadSignature?: string;
};

function writeToTargetAtomic(targetFile: string, payload: string): boolean {
  const dir = path.dirname(targetFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpFile = `${targetFile}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;

  try {
    fs.writeFileSync(tmpFile, payload, 'utf-8');
    try {
      fs.renameSync(tmpFile, targetFile);
    } catch {
      fs.writeFileSync(targetFile, payload, 'utf-8');
      if (fs.existsSync(tmpFile)) {
        fs.unlinkSync(tmpFile);
      }
    }
    return true;
  } catch {
    try {
      if (fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
    } catch {}
    return false;
  }
}

function writeSnapshotFileAtomic(store: ServiceSnapshotStore): void {
  const payload = JSON.stringify(store, null, 2);
  let savedFile = PRIMARY_SNAPSHOT_FILE;

  // Always update in-process cache first so serverless/read-only runtimes never lose edits
  globalSnapshotState.__serviceSnapshotPayloadSignature = JSON.stringify({
    source: store.source,
    services: store.services,
    redirects: store.redirects,
  });

  let written = writeToTargetAtomic(PRIMARY_SNAPSHOT_FILE, payload);
  if (!written) {
    savedFile = TMP_SNAPSHOT_FILE;
    written = writeToTargetAtomic(TMP_SNAPSHOT_FILE, payload);
  }

  if (written) {
    try {
      const stat = fs.statSync(savedFile);
      globalSnapshotState.__serviceSnapshotCache = {
        filePath: savedFile,
        mtimeMs: stat.mtimeMs,
        size: stat.size,
        store,
      };
      return;
    } catch {}
  }

  globalSnapshotState.__serviceSnapshotCache = {
    filePath: 'memory',
    mtimeMs: Date.now(),
    size: payload.length,
    store,
  };
}

function pickReadableSnapshotFile(): { filePath: string; stat: fs.Stats } | null {
  const candidates = [PRIMARY_SNAPSHOT_FILE, TMP_SNAPSHOT_FILE];
  let best: { filePath: string; stat: fs.Stats } | null = null;

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const stat = fs.statSync(candidate);
        if (!best || stat.mtimeMs > best.stat.mtimeMs) {
          best = { filePath: candidate, stat };
        }
      }
    } catch {}
  }
  return best;
}

export function readServiceSnapshot(): ServiceSnapshotStore {
  const target = pickReadableSnapshotFile();

  if (target) {
    try {
      const cached = globalSnapshotState.__serviceSnapshotCache;
      if (
        cached &&
        cached.filePath === target.filePath &&
        cached.mtimeMs === target.stat.mtimeMs &&
        cached.size === target.stat.size
      ) {
        return cached.store;
      }

      const raw = fs.readFileSync(target.filePath, 'utf-8');
      const parsed = JSON.parse(raw);

      if (parsed && Array.isArray(parsed.services)) {
        const store: ServiceSnapshotStore = {
          version: 1,
          source: parsed.source === 'database' ? 'database' : 'seed',
          updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
          services: normalizeSnapshotServices(parsed.services),
          redirects: normalizeSnapshotRedirects(parsed.redirects || []),
        };
        globalSnapshotState.__serviceSnapshotCache = {
          filePath: target.filePath,
          mtimeMs: target.stat.mtimeMs,
          size: target.stat.size,
          store,
        };
        globalSnapshotState.__serviceSnapshotPayloadSignature = JSON.stringify({
          source: store.source,
          services: store.services,
          redirects: store.redirects,
        });
        return store;
      }
    } catch (err) {
      console.warn('[ServiceSnapshot] Could not read persistent snapshot from disk:', err);
    }
  }

  if (globalSnapshotState.__serviceSnapshotCache?.store) {
    return globalSnapshotState.__serviceSnapshotCache.store;
  }

  const seedStore = getInitialSeedSnapshot();
  writeSnapshotFileAtomic(seedStore);
  return seedStore;
}

export function writeServiceSnapshot(
  services: any[],
  redirects?: ServiceRedirectSnapshot[],
  source: 'database' | 'seed' = 'database'
): ServiceSnapshotStore {
  const existing = pickReadableSnapshotFile() ? readServiceSnapshot() : globalSnapshotState.__serviceSnapshotCache?.store || null;
  const normalizedServices = normalizeSnapshotServices(services);
  const normalizedRedirects = normalizeSnapshotRedirects(
    redirects !== undefined ? redirects : existing?.redirects || []
  );

  const signature = JSON.stringify({
    source,
    services: normalizedServices,
    redirects: normalizedRedirects,
  });

  if (
    existing &&
    globalSnapshotState.__serviceSnapshotPayloadSignature === signature
  ) {
    return existing;
  }

  const nextStore: ServiceSnapshotStore = {
    version: 1,
    source,
    updatedAt: new Date().toISOString(),
    services: normalizedServices,
    redirects: normalizedRedirects,
  };

  writeSnapshotFileAtomic(nextStore);
  return nextStore;
}

export function findSnapshotRedirect(oldSlug: string): string | null {
  const normalized = String(oldSlug || '').trim().toLowerCase();
  if (!normalized) return null;
  const store = readServiceSnapshot();
  const hit = store.redirects.find((r) => r.oldSlug === normalized);
  return hit && hit.newSlug !== normalized ? hit.newSlug : null;
}

export function upsertSnapshotRedirect(
  entityId: number,
  oldSlugRaw: string,
  newSlugRaw: string
): void {
  const oldSlug = String(oldSlugRaw || '').trim().toLowerCase();
  const newSlug = String(newSlugRaw || '').trim().toLowerCase();
  if (!oldSlug || !newSlug || oldSlug === newSlug) return;

  const store = readServiceSnapshot();
  const nextRedirects = store.redirects
    .filter((r) => r.oldSlug !== newSlug)
    .map((r) => (r.newSlug === oldSlug ? { ...r, newSlug } : r));

  const idx = nextRedirects.findIndex((r) => r.oldSlug === oldSlug);
  if (idx !== -1) {
    nextRedirects[idx] = { entityId, oldSlug, newSlug };
  } else {
    nextRedirects.push({ entityId, oldSlug, newSlug });
  }

  writeServiceSnapshot(store.services, nextRedirects, store.source);
}

export function removeSnapshotRedirectsForEntity(entityId: number): void {
  const store = readServiceSnapshot();
  const nextRedirects = store.redirects.filter((r) => Number(r.entityId) !== Number(entityId));
  if (nextRedirects.length !== store.redirects.length) {
    writeServiceSnapshot(store.services, nextRedirects, store.source);
  }
}
