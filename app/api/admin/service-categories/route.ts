import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getServiceCategoriesAdmin, createServiceCategory } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const categories = await getServiceCategoriesAdmin();
    return NextResponse.json({ success: true, data: categories });
  } catch (error: any) {
    console.error('Fetch service categories error:', error);
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.name || !body.name.trim()) {
      return NextResponse.json({ error: 'Category Name is required.' }, { status: 400 });
    }

    const created = await createServiceCategory({
      name: body.name.trim(),
      slug: body.slug || body.name.trim(),
      description: body.description || '',
      sequence: Number(body.sequence !== undefined ? body.sequence : (body.order !== undefined ? body.order : 0)),
      status: body.status === 'Inactive' ? 'Inactive' : 'Active',
      metaAuthor: body.metaAuthor,
      metaTitle: body.metaTitle,
      metaKeywords: body.metaKeywords,
      metaDescription: body.metaDescription,
    });

    try {
      revalidatePath('/admin/service-categories');
      revalidatePath('/admin/services');
      revalidatePath('/services');
    } catch (e) {}

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    console.error('Create service category error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create category' }, { status: 500 });
  }
}
