import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getServiceCategoryById, updateServiceCategory, deleteServiceCategory } from '@/lib/db';

interface RouteProps {
  params: Promise<{ id: string }>;
}

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const category = await getServiceCategoryById(numId);
    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: category });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const body = await request.json();
    const updated = await updateServiceCategory(numId, body);
    if (!updated) {
      return NextResponse.json({ error: 'Category not found or could not be updated' }, { status: 404 });
    }

    try {
      revalidatePath('/admin/service-categories');
      revalidatePath('/admin/services');
      revalidatePath('/services');
    } catch (e) {}

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error('Update category error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update category' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const success = await deleteServiceCategory(numId);
    if (!success) {
      return NextResponse.json({ error: 'Category not found or could not be deleted' }, { status: 404 });
    }

    try {
      revalidatePath('/admin/service-categories');
      revalidatePath('/admin/services');
      revalidatePath('/services');
    } catch (e) {}

    return NextResponse.json({ success: true, message: 'Category deleted successfully' });
  } catch (error: any) {
    console.error('Delete category error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete category' }, { status: 500 });
  }
}
