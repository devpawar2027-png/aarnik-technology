import { NextRequest, NextResponse } from 'next/server';
import { testSMTPConnection } from '@/lib/management-service-phase3';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = body.testEmail || 'admin@aarniktechnology.com';
    const result = await testSMTPConnection(email);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
