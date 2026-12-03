import { getDbPool } from './db';
import { normalizeSlug } from './seo-slug';
import {
  findSnapshotRedirect,
  upsertSnapshotRedirect,
  removeSnapshotRedirectsForEntity,
} from './service-snapshot';

export type RedirectEntityType =
  | 'service'
  | 'internship'
  | 'product'
  | 'portfolio'
  | 'blog'
  | 'career';

const globalForRedirects = globalThis as unknown as {
  slugRedirectMemoryMap?: Map<string, { entityId: number; newSlug: string }>;
  slugRedirectTableEnsured?: boolean;
};

function getMemoryRedirectMap(): Map<string, { entityId: number; newSlug: string }> {
  if (!globalForRedirects.slugRedirectMemoryMap) {
    globalForRedirects.slugRedirectMemoryMap = new Map();
  }
  return globalForRedirects.slugRedirectMemoryMap;
}

function memKey(entityType: RedirectEntityType, oldSlug: string): string {
  return `${entityType}:${normalizeSlug(oldSlug)}`;
}

async function ensureSlugRedirectsTable(): Promise<void> {
  if (globalForRedirects.slugRedirectTableEnsured) return;
  const pool = getDbPool();
  if (!pool) return;

  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS slug_redirects (
        id INT AUTO_INCREMENT PRIMARY KEY,
        entityType VARCHAR(64) NOT NULL,
        entityId INT NOT NULL,
        oldSlug VARCHAR(191) NOT NULL,
        newSlug VARCHAR(191) NOT NULL,
        createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY uq_entity_old_slug (entityType, oldSlug),
        KEY idx_entity_id (entityType, entityId)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    globalForRedirects.slugRedirectTableEnsured = true;
  } catch {
    // Non-fatal in read-only or offline DB fallback mode
  }
}

/**
 * Records a permanent oldSlug -> newSlug redirect and flattens any existing chains
 * so A -> B -> C becomes A -> C and B -> C directly (zero redirect chains or loops).
 */
export async function recordSlugRedirect(
  entityType: RedirectEntityType,
  entityId: number,
  oldSlugRaw: string,
  newSlugRaw: string
): Promise<void> {
  const oldSlug = normalizeSlug(oldSlugRaw);
  const newSlug = normalizeSlug(newSlugRaw);
  if (!oldSlug || !newSlug || oldSlug === newSlug) return;

  const mem = getMemoryRedirectMap();
  for (const [k, v] of Array.from(mem.entries())) {
    if (k.startsWith(`${entityType}:`) && v.newSlug === oldSlug) {
      mem.set(k, { entityId: v.entityId, newSlug });
    }
  }
  mem.delete(memKey(entityType, newSlug));
  mem.set(memKey(entityType, oldSlug), { entityId, newSlug });

  if (entityType === 'service') {
    upsertSnapshotRedirect(entityId, oldSlug, newSlug);
  }

  await ensureSlugRedirectsTable();
  const pool = getDbPool();
  if (pool) {
    try {
      await pool.query('DELETE FROM slug_redirects WHERE entityType = ? AND oldSlug = ?', [
        entityType,
        newSlug,
      ]);
      await pool.query(
        'UPDATE slug_redirects SET newSlug = ? WHERE entityType = ? AND newSlug = ?',
        [newSlug, entityType, oldSlug]
      );
      await pool.query(
        `INSERT INTO slug_redirects (entityType, entityId, oldSlug, newSlug, createdAt)
         VALUES (?, ?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE entityId = VALUES(entityId), newSlug = VALUES(newSlug)`,
        [entityType, entityId, oldSlug, newSlug]
      );
    } catch {}
  }
}

/**
 * Resolves a historical slug to the latest target slug for permanent 308 redirection.
 */
export async function resolveSlugRedirect(
  entityType: RedirectEntityType,
  slugRaw: string
): Promise<string | null> {
  const slug = normalizeSlug(slugRaw);
  if (!slug) return null;

  let dbChecked = false;
  const pool = getDbPool();
  if (pool) {
    try {
      await ensureSlugRedirectsTable();
      const [rows]: any = await pool.query(
        'SELECT newSlug FROM slug_redirects WHERE entityType = ? AND oldSlug = ? LIMIT 1',
        [entityType, slug]
      );
      dbChecked = true;
      if (rows && rows.length > 0 && rows[0].newSlug && rows[0].newSlug !== slug) {
        return rows[0].newSlug;
      }
    } catch {}
  }

  if (!dbChecked) {
    const memMatch = getMemoryRedirectMap().get(memKey(entityType, slug));
    if (memMatch && memMatch.newSlug !== slug) {
      return memMatch.newSlug;
    }

    if (entityType === 'service') {
      const snapMatch = findSnapshotRedirect(slug);
      if (snapMatch && snapMatch !== slug) {
        return snapMatch;
      }
    }
  }

  return null;
}

export async function clearEntitySlugRedirects(
  entityType: RedirectEntityType,
  entityId: number
): Promise<void> {
  const mem = getMemoryRedirectMap();
  for (const [k, v] of Array.from(mem.entries())) {
    if (k.startsWith(`${entityType}:`) && Number(v.entityId) === Number(entityId)) {
      mem.delete(k);
    }
  }

  if (entityType === 'service') {
    removeSnapshotRedirectsForEntity(entityId);
  }

  const pool = getDbPool();
  if (pool) {
    try {
      await ensureSlugRedirectsTable();
      await pool.query('DELETE FROM slug_redirects WHERE entityType = ? AND entityId = ?', [
        entityType,
        entityId,
      ]);
    } catch {}
  }
}

/**
 * Checks if a candidate slug is already claimed by another record's historical redirect.
 */
export async function isHistoricalSlugConflict(
  entityType: RedirectEntityType,
  candidateSlugRaw: string,
  excludeEntityId?: number
): Promise<boolean> {
  const candidateSlug = normalizeSlug(candidateSlugRaw);
  if (!candidateSlug) return false;

  const pool = getDbPool();
  if (pool) {
    try {
      await ensureSlugRedirectsTable();
      const [rows]: any = await pool.query(
        'SELECT entityId FROM slug_redirects WHERE entityType = ? AND oldSlug = ? LIMIT 1',
        [entityType, candidateSlug]
      );
      if (
        rows &&
        rows.length > 0 &&
        (excludeEntityId === undefined || Number(rows[0].entityId) !== Number(excludeEntityId))
      ) {
        return true;
      }
    } catch {}
  }

  const memMatch = getMemoryRedirectMap().get(memKey(entityType, candidateSlug));
  if (memMatch && (excludeEntityId === undefined || memMatch.entityId !== excludeEntityId)) {
    return true;
  }

  return false;
}
