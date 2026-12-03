import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getServiceById, updateService, deleteService, extractServiceFields } from '@/lib/db';
import { isDatabaseUnavailableError } from '@/lib/service-snapshot';
import { saveBase64File } from '@/lib/file-upload';

interface RouteProps {
  params: Promise<{ id: string }>;
}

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
    return NextResponse.json({
      success: true,
      data: {
        ...service,
        ...extra,
      },
    });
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
    const existing = await getServiceById(numId, { requireDb: true });
    if (!existing) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    const currentExtra = extractServiceFields(existing);

    const [savedBanner, savedFeature, savedImage1, savedImage2] = await Promise.all([
      body.banner !== undefined ? saveBase64File(body.banner, 'banner', 'services') : Promise.resolve(currentExtra.banner),
      (body.feature !== undefined || body.featuredImage !== undefined)
        ? saveBase64File(body.feature || body.featuredImage, 'feature', 'services')
        : Promise.resolve(currentExtra.feature),
      body.image1 !== undefined ? saveBase64File(body.image1, 'img1', 'services') : Promise.resolve(currentExtra.image1),
      body.image2 !== undefined ? saveBase64File(body.image2, 'img2', 'services') : Promise.resolve(currentExtra.image2),
    ]);

    const updated = await updateService(numId, {
      ...body,
      name: body.name || body.title,
      banner: savedBanner || currentExtra.banner,
      feature: savedFeature || currentExtra.feature,
      image1: savedImage1 || currentExtra.image1,
      image2: savedImage2 || currentExtra.image2,
    });

    try {
      revalidatePath('/services');
      revalidatePath('/service-list');
      revalidatePath('/admin/services');
      revalidatePath('/sitemap.xml');
      revalidatePath('/', 'layout');
      if (updated?.slug) {
        revalidatePath(`/services/${updated.slug}`);
      }
      if (existing.slug && existing.slug !== updated?.slug) {
        revalidatePath(`/services/${existing.slug}`);
      }
    } catch (e) {
      console.warn('Revalidation warning:', e);
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error('Update service error:', error);
    const msg = error?.message || 'Failed to update service';
    const status = isDatabaseUnavailableError(error)
      ? 503
      : msg.includes('already exists') || msg.includes('reserved') || msg.includes('SEO URL')
      ? 409
      : 500;
    return NextResponse.json(
      { error: msg, code: isDatabaseUnavailableError(error) ? 'DB_UNAVAILABLE' : undefined },
      { status }
    );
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
    const existing = await getServiceById(numId, { requireDb: true });
    if (!existing) {
      return NextResponse.json({ error: 'Service not found or could not be deleted' }, { status: 404 });
    }
    const success = await deleteService(numId);
    if (!success) {
      return NextResponse.json({ error: 'Service not found or could not be deleted' }, { status: 404 });
    }

    try {
      revalidatePath('/services');
      revalidatePath('/service-list');
      revalidatePath('/admin/services');
      revalidatePath('/sitemap.xml');
      revalidatePath('/', 'layout');
      if (existing?.slug) {
        revalidatePath(`/services/${existing.slug}`);
      }
    } catch (e) {}

    return NextResponse.json({ success: true, message: 'Service deleted successfully' });
  } catch (error: any) {
    console.error('Delete service error:', error);
    const status = isDatabaseUnavailableError(error) ? 503 : 500;
    return NextResponse.json(
      {
        error: error.message || 'Failed to delete service',
        code: isDatabaseUnavailableError(error) ? 'DB_UNAVAILABLE' : undefined,
      },
      { status }
    );
  }
}
