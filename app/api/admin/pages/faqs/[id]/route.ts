import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getGlobalFAQById, updateGlobalFAQ, deleteGlobalFAQ } from '@/lib/management-service-phase2';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const faq = await getGlobalFAQById(id);
  if (!faq) {
    return NextResponse.json({ success: false, error: 'FAQ not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, faq });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const resolved = await params;
    const id = parseInt(resolved.id, 10);
    const body = await req.json();

    const updated = await updateGlobalFAQ(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'FAQ not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, faq: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Update failed' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const resolved = await params;
    const id = parseInt(resolved.id, 10);
    const deleted = await deleteGlobalFAQ(id);
    return NextResponse.json({ success: deleted });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Delete failed' }, { status: 500 });
  }
}
