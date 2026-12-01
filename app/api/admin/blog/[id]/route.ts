import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getBlogPostById, updateBlogPost, deleteBlogPost } from '@/lib/management-service';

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
  const post = await getBlogPostById(id);
  if (!post) {
    return NextResponse.json({ success: false, error: 'Blog post not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, post });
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

    const updated = await updateBlogPost(id, body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, post: updated });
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
  await deleteBlogPost(id);
  return NextResponse.json({ success: true });
}
