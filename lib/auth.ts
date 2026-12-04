import crypto from 'crypto';
import { cookies, headers } from 'next/headers';

export const ADMIN_SESSION_COOKIE = 'aarnik_admin_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface AdminSessionPayload {
  id: number;
  email: string;
  name: string;
  role: string;
  iat: number;
  exp: number;
}

function getSigningSecret(): string {
  const configured = (process.env.JWT_SECRET || '').trim();
  if (configured) return configured;
  const seed = process.env.DATABASE_URL || process.env.ADMIN_PASSWORD || 'aarnik-tech-session-fallback-key';
  return crypto.createHash('sha256').update(`aarnik-session:${seed}`).digest('hex');
}

function toBase64Url(input: string): string {
  return Buffer.from(input, 'utf-8')
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  return Buffer.from(padded, 'base64').toString('utf-8');
}

export function signAdminToken(user: {
  id?: number;
  email: string;
  name?: string;
  role?: string;
}): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    id: Number(user.id) || 1,
    email: String(user.email || 'admin@aarniktechnology.com'),
    name: String(user.name || 'System Administrator'),
    role: String(user.role || 'ADMIN'),
    iat: nowSec,
    exp: nowSec + SESSION_MAX_AGE_SECONDS,
  };
  const encoded = toBase64Url(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return `${encoded}.${sig}`;
}

export function verifySignedAdminToken(token?: string | null): AdminSessionPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  const sigBuf = Buffer.from(sig, 'utf-8');
  const expectedBuf = Buffer.from(expectedSig, 'utf-8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(fromBase64Url(encoded)) as AdminSessionPayload;
    const nowSec = Math.floor(Date.now() / 1000);
    if (!parsed || typeof parsed.exp !== 'number' || parsed.exp <= nowSec || !parsed.email) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSessionInfo(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_SESSION_COOKIE);
    const verified = verifySignedAdminToken(session?.value);
    if (verified) return verified;

    // Optional Bearer token support for explicit API automation when matching signed token
    const headersList = await headers();
    const authHeader = headersList.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const bearerToken = authHeader.slice(7).trim();
      const verifiedBearer = verifySignedAdminToken(bearerToken);
      if (verifiedBearer) return verifiedBearer;
    }

    return null;
  } catch (e) {
    console.error('Session verification error:', e);
    return null;
  }
}

export async function verifyAdminSession(): Promise<boolean> {
  const info = await getAdminSessionInfo();
  return Boolean(info);
}

export async function verifySameOriginCsrf(request: Request): Promise<boolean> {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser clients or same-origin curl without Origin header

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const hostHeader = (
      request.headers.get('x-forwarded-host') ||
      request.headers.get('host') ||
      ''
    )
      .split(',')[0]
      .trim()
      .toLowerCase();

    if (!hostHeader) return true;
    return originHost === hostHeader;
  } catch {
    return false;
  }
}

export async function setAdminSession(user?: {
  id?: number;
  email: string;
  name?: string;
  role?: string;
}) {
  const cookieStore = await cookies();
  const headersList = await headers();
  const proto = (headersList.get('x-forwarded-proto') || '').toLowerCase();
  const isHttps =
    proto === 'https' ||
    (process.env.NEXT_PUBLIC_APP_URL || '').toLowerCase().startsWith('https://');

  const token = signAdminToken({
    id: user?.id || 1,
    email: user?.email || process.env.ADMIN_EMAIL || 'admin@aarniktechnology.com',
    name: user?.name || 'System Administrator',
    role: user?.role || 'ADMIN',
  });

  cookieStore.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' && isHttps,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}
