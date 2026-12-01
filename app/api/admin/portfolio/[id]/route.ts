import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getPortfolioById, updatePortfolio, deletePortfolio } from '@/lib/management-service';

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
  const project = await getPortfolioById(id);
  if (!project) {
    return NextResponse.json({ success: false, error: 'Portfolio project not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, project });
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

    const updated = await updatePortfolio(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Portfolio project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, project: updated });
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

  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  await deletePortfolio(id);
  return NextResponse.json({ success: true });
}
