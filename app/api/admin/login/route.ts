import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { NextRequest, NextResponse } from 'next/server';
import { setAdminSession, verifySameOriginCsrf } from '@/lib/auth';
import { getDbPool } from '@/lib/db';
import { prisma } from '@/lib/prisma';
import { checkRateLimit, getClientIpFromHeaders } from '@/lib/media-storage';

export const dynamic = 'force-dynamic';

function timingSafeCompareText(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a, 'utf-8').digest();
  const hashB = crypto.createHash('sha256').update(b, 'utf-8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

async function verifyPasswordMatch(inputPassword: string, storedPassword: string): Promise<boolean> {
  if (!storedPassword) return false;
  if (
    storedPassword.startsWith('$2a$') ||
    storedPassword.startsWith('$2b$') ||
    storedPassword.startsWith('$2y$')
  ) {
    try {
      return await bcrypt.compare(inputPassword, storedPassword);
    } catch {
      return false;
    }
  }
  return timingSafeCompareText(inputPassword, storedPassword);
}

interface MatchedAdminAccount {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
}

async function findAdminAccountInDb(identifier: string): Promise<{
  dbReachable: boolean;
  account: MatchedAdminAccount | null;
}> {
  const cleanId = identifier.trim();
  if (!cleanId) return { dbReachable: false, account: null };

  const isEmailInput = cleanId.includes('@');

  // 1. Try Prisma Admin model
  if (prisma) {
    try {
      if (isEmailInput) {
        const byEmail = await prisma.admin.findFirst({
          where: { email: cleanId.toLowerCase() },
        });
        if (byEmail) {
          return {
            dbReachable: true,
            account: {
              id: byEmail.id,
              email: byEmail.email,
              password: byEmail.password,
              name: byEmail.name,
              role: byEmail.role,
            },
          };
        }
      } else {
        // Safe unique username/name lookup only if unambiguous (exact 1 matching account)
        const matches = await prisma.admin.findMany({
          where: { name: cleanId },
          take: 2,
        });
        if (matches.length === 1) {
          const u = matches[0];
          return {
            dbReachable: true,
            account: {
              id: u.id,
              email: u.email,
              password: u.password,
              name: u.name,
              role: u.role,
            },
          };
        }
      }
      return { dbReachable: true, account: null };
    } catch {}
  }

  // 2. Try mysql2 direct pool
  const pool = getDbPool();
  if (pool) {
    try {
      if (isEmailInput) {
        const [rows]: any = await pool.query(
          'SELECT id, email, password, name, role FROM admins WHERE LOWER(email) = LOWER(?) LIMIT 1',
          [cleanId]
        );
        if (rows && rows.length > 0) {
          return { dbReachable: true, account: rows[0] };
        }
      } else {
        const [rows]: any = await pool.query(
          'SELECT id, email, password, name, role FROM admins WHERE LOWER(name) = LOWER(?) LIMIT 2',
          [cleanId]
        );
        if (rows && rows.length === 1) {
          return { dbReachable: true, account: rows[0] };
        }
      }
      return { dbReachable: true, account: null };
    } catch {}
  }

  return { dbReachable: false, account: null };
}

export async function POST(request: NextRequest) {
  if (!(await verifySameOriginCsrf(request))) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIpFromHeaders(request.headers);
  const limit = checkRateLimit(`admin_login:${ip}`, 10, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed sign-in attempts. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
      },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await request.json();
    const rawIdentifier = String(body.identifier ?? body.email ?? body.username ?? '').trim();
    const rawPassword = String(body.password ?? '');

    if (!rawIdentifier || !rawPassword) {
      return NextResponse.json(
        { error: 'Please enter both your administrator email/username and password.' },
        { status: 400 }
      );
    }

    // Check existing MySQL admins table first
    const dbLookup = await findAdminAccountInDb(rawIdentifier);
    if (dbLookup.account) {
      const ok = await verifyPasswordMatch(rawPassword, dbLookup.account.password);
      if (!ok) {
        return NextResponse.json(
          { error: 'Invalid administrator credentials. Please check your email/username and password.' },
          { status: 401 }
        );
      }

      await setAdminSession({
        id: dbLookup.account.id,
        email: dbLookup.account.email,
        name: dbLookup.account.name,
        role: dbLookup.account.role,
      });

      return NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: {
          email: dbLookup.account.email,
          name: dbLookup.account.name,
          role: dbLookup.account.role,
        },
      });
    }

    // Fallback to configured environment admin account (preserving existing login workflow without DB resets)
    const validEmail = (process.env.ADMIN_EMAIL || 'admin@aarniktechnology.com').trim();
    const validPassword = process.env.ADMIN_PASSWORD || 'aarnik@2026';
    const optionalUsername = (process.env.ADMIN_USERNAME || '').trim();

    const identifierMatchesEnv =
      rawIdentifier.toLowerCase() === validEmail.toLowerCase() ||
      (optionalUsername && rawIdentifier.toLowerCase() === optionalUsername.toLowerCase());

    if (identifierMatchesEnv && (await verifyPasswordMatch(rawPassword, validPassword))) {
      await setAdminSession({
        id: 1,
        email: validEmail,
        name: 'System Administrator',
        role: 'ADMIN',
      });

      return NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: {
          email: validEmail,
          name: 'System Administrator',
          role: 'ADMIN',
        },
      });
    }

    return NextResponse.json(
      { error: 'Invalid administrator credentials. Please check your email/username and password.' },
      { status: 401 }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Server error during login' }, { status: 500 });
  }
}
