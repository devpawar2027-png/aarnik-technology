import { NextRequest, NextResponse } from 'next/server';
import { getDbPool } from '@/lib/db';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIpFromHeaders } from '@/lib/media-storage';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

async function checkMySqlReachable(): Promise<boolean> {
  const timeoutMs = 2000;

  const raceTimeout = <T,>(promise: Promise<T>): Promise<T> =>
    Promise.race([
      promise,
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error('DB health ping timeout')), timeoutMs)
      ),
    ]);

  const pool = getDbPool();
  if (pool) {
    try {
      await raceTimeout(pool.query('SELECT 1'));
      return true;
    } catch {}
  }

  if (prisma) {
    try {
      await raceTimeout(prisma.$queryRaw`SELECT 1`);
      return true;
    } catch {}
  }

  return false;
}

export async function GET(req: NextRequest) {
  const ip = getClientIpFromHeaders(req.headers);
  const limit = checkRateLimit(`admin_health:${ip}`, 30, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { status: 'unavailable', error: 'Rate limit exceeded' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  const connected = await checkMySqlReachable();
  return NextResponse.json(
    {
      status: connected ? 'connected' : 'unavailable',
      connected,
      checkedAt: new Date().toISOString(),
    },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    }
  );
}
