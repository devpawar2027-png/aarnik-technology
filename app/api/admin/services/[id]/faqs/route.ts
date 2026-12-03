import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getServiceById, updateService, extractServiceFields } from '@/lib/db';
import { isDatabaseUnavailableError } from '@/lib/service-snapshot';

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
    const service = await getServiceById(numId);
    if (!service) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    const extra = extractServiceFields(service);
    return NextResponse.json({ success: true, data: extra.faqs || [] });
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
    const faqs = Array.isArray(body.faqs) ? body.faqs : (Array.isArray(body) ? body : []);

    const updated = await updateService(numId, { faqs });
    if (!updated) {
      return NextResponse.json({ error: 'Service not found or could not be updated' }, { status: 404 });
    }

    try {
      revalidatePath('/admin/services');
      revalidatePath('/services');
      if (updated.slug) {
        revalidatePath(`/services/${updated.slug}`);
      }
    } catch (e) {}

    const extra = extractServiceFields(updated);
    return NextResponse.json({ success: true, data: extra.faqs || [] });
  } catch (error: any) {
    console.error('Update service FAQs error:', error);
    const status = isDatabaseUnavailableError(error) ? 503 : 500;
    return NextResponse.json(
      {
        error: error.message || 'Failed to update FAQs',
        code: isDatabaseUnavailableError(error) ? 'DB_UNAVAILABLE' : undefined,
      },
      { status }
    );
  }
}
