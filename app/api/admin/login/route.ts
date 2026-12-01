import { NextResponse } from 'next/server';
import { setAdminSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Default admin credentials
    const validEmail = process.env.ADMIN_EMAIL || 'admin@aarniktechnology.com';
    const validPassword = process.env.ADMIN_PASSWORD || 'aarnik@2026';

    if (email === validEmail && password === validPassword) {
      await setAdminSession();
      return NextResponse.json({ success: true, message: 'Authentication successful' });
    }

    return NextResponse.json(
      { error: 'Invalid administrator email or password' },
      { status: 401 }
    );
  } catch (err: any) {
    return NextResponse.json({ error: 'Server error during login' }, { status: 500 });
  }
}

