import type { PrismaClient } from '@prisma/client';

let prismaInstance: PrismaClient | null = null;

try {
  const globalForPrisma = globalThis as unknown as { prisma: any };

  if (globalForPrisma.prisma) {
    prismaInstance = globalForPrisma.prisma;
  } else {
    const { PrismaClient } = require('@prisma/client');

    // Strict connection limits to prevent MySQL ERROR HY000 (1040): Too many connections
    const dbUrl = process.env.DATABASE_URL || '';
    let finalUrl = dbUrl;
    if (finalUrl && !finalUrl.includes('connection_limit')) {
      const delim = finalUrl.includes('?') ? '&' : '?';
      finalUrl = `${finalUrl}${delim}connection_limit=2&pool_timeout=5`;
    }

    prismaInstance = new PrismaClient({
      log: ['error'],
      ...(finalUrl ? { datasources: { db: { url: finalUrl } } } : {}),
    });

    globalForPrisma.prisma = prismaInstance;
  }
} catch (e) {
  // Graceful fallback when Prisma client is not yet generated
}

export const prisma = prismaInstance;

/**
 * Executes a Prisma query with automatic retry and backoff.
 * Handles dropped connections, idle timeouts, and connection pool saturation gracefully.
 */
export async function executePrismaWithRetry<T>(fn: () => Promise<T>, maxRetries = 1): Promise<T> {
  let lastError: any = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: any) {
      lastError = err;
      const msg = err?.message || '';
      const isConnectionIssue =
        msg.includes('Server has closed the connection') ||
        msg.includes('Connection lost') ||
        msg.includes('ECONNRESET') ||
        msg.includes('ETIMEDOUT') ||
        msg.includes('Can\'t reach database server') ||
        msg.includes('Too many connections') ||
        msg.includes('1040') ||
        err?.code === 'P1017' || // Server has closed connection
        err?.code === 'P1001';   // Can't reach database server

      // If MySQL is throwing 1040 (Too many connections), do not hammer it with repeated retries
      if (msg.includes('1040') || msg.includes('Too many connections')) {
        console.warn(`[Prisma] MySQL 1040 connection limit saturated. Falling back immediately.`);
        throw err;
      }

      if (isConnectionIssue && attempt < maxRetries && prismaInstance) {
        console.warn(`[Prisma] Database connection issue (${msg}). Backing off before retry (attempt ${attempt + 1}/${maxRetries})...`);
        await new Promise((resolve) => setTimeout(resolve, 500 * (attempt + 1)));
        continue;
      }
      throw err;
    }
  }

  throw lastError;
}

export default prisma;
