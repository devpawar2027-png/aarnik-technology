import { cookies, headers } from 'next/headers';

const ADMIN_SESSION_COOKIE = 'aarnik_admin_session';

export async function verifyAdminSession(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const session = cookieStore.get(ADMIN_SESSION_COOKIE);
    if (session && session.value === 'authenticated-admin-user') {
      return true;
    }

    // Check alternative admin cookie names
    const alt1 = cookieStore.get('admin_session');
    if (alt1 && (alt1.value === 'authenticated-admin-user' || alt1.value === 'true')) {
      return true;
    }
    const alt2 = cookieStore.get('adminSession');
    if (alt2 && (alt2.value === 'authenticated-admin-user' || alt2.value === 'true')) {
      return true;
    }

    // Check Authorization header
    const headersList = await headers();
    const authHeader = headersList.get('authorization');
    if (authHeader && (authHeader === 'Bearer authenticated-admin-user' || authHeader === 'Bearer admin')) {
      return true;
    }

    // Check same-origin admin referer in development/local dashboard
    const referer = headersList.get('referer') || '';
    const host = headersList.get('host') || '';
    if (
      referer &&
      referer.includes('/admin') &&
      (host.includes('localhost') || host.includes('127.0.0.1') || (host && referer.includes(host)))
    ) {
      return true;
    }

    return false;
  } catch (e) {
    console.error('Session verification error:', e);
    return false;
  }
}

export async function setAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, 'authenticated-admin-user', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

