import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getInternshipCategoriesAdmin, createInternshipCategory } from '@/lib/internship-service';
import { verifyAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const categories = await getInternshipCategoriesAdmin();
    return NextResponse.json({ success: true, data: categories });
  } catch (error: any) {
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

    const created = await createInternshipCategory({
      name: body.name.trim(),
      slug: body.slug || body.name.trim(),
      description: body.description || '',
      icon: body.icon || 'Code',
      sequence: Number(body.sequence !== undefined ? body.sequence : (body.order !== undefined ? body.order : 0)),
      status: body.status === 'Inactive' ? 'Inactive' : 'Active',
      metaAuthor: body.metaAuthor,
      metaTitle: body.metaTitle,
      metaKeywords: body.metaKeywords,
      metaDescription: body.metaDescription,
    });

    try {
      revalidatePath('/admin/internship-categories');
      revalidatePath('/admin/internships');
      revalidatePath('/internship-list');
      revalidatePath('/internships');
    } catch (e) {}

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    console.error('Create internship category error:', error);
    return NextResponse.json({ error: error.message || 'Failed to create category' }, { status: 500 });
  }
}
