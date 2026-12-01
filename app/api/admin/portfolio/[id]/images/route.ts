import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getPortfolioById, updatePortfolio } from '@/lib/management-service';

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
    return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
  }

  return NextResponse.json({ success: true, images: project.images || [] });
}

export async function POST(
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
    const project = await getPortfolioById(id);
    if (!project) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    const body = await req.json();
    const images = project.images || [];
    const newImageId = images.length > 0 ? Math.max(...images.map((img) => img.id)) + 1 : 1;

    const newImage = {
      id: newImageId,
      url: body.url || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
      title: body.title || `Project Image ${newImageId}`,
      alt: body.alt || project.title,
      sequence: body.sequence || images.length + 1,
      status: body.status || 'Active',
    };

    const updatedImages = [...images, newImage];
    await updatePortfolio(id, { images: updatedImages });

    return NextResponse.json({ success: true, image: newImage, images: updatedImages });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to add image' }, { status: 500 });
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
    const { searchParams } = new URL(req.url);
    const imageId = parseInt(searchParams.get('imageId') || '', 10);

    const project = await getPortfolioById(id);
    if (!project) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    const updatedImages = (project.images || []).filter((img) => img.id !== imageId);
    await updatePortfolio(id, { images: updatedImages });

    return NextResponse.json({ success: true, images: updatedImages });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to delete image' }, { status: 500 });
  }
}
