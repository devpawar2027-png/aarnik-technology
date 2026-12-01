import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getGlobalFAQsAdmin, createGlobalFAQ } from '@/lib/management-service-phase2';

export async function GET(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const filterModule = searchParams.get('module') || 'For All';

  const faqs = await getGlobalFAQsAdmin(filterModule);
  return NextResponse.json({ success: true, faqs });
}

export async function POST(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    if (!body.question || !body.question.trim()) {
      return NextResponse.json({ success: false, error: 'FAQ question is required' }, { status: 400 });
    }

    const created = await createGlobalFAQ(body);
    return NextResponse.json({ success: true, faq: created }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Internal error' }, { status: 500 });
  }
}
