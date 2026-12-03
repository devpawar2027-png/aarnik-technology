import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getAllServicesAdmin, createService, isServicesDatabaseAvailable } from '@/lib/db';
import { isDatabaseUnavailableError } from '@/lib/service-snapshot';
import { saveBase64File } from '@/lib/file-upload';

export const dynamic = 'force-dynamic';

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const [services, dbAvailable] = await Promise.all([
      getAllServicesAdmin(),
      isServicesDatabaseAvailable(),
    ]);
    return NextResponse.json({ success: true, data: services, dbAvailable });
  } catch (error: any) {
    const status = isDatabaseUnavailableError(error) ? 503 : 500;
    return NextResponse.json({ error: error.message || 'Server error' }, { status });
  }
}

export async function POST(request: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const serviceName = body.name || body.title;

    if (!serviceName || !serviceName.trim()) {
      return NextResponse.json({ error: 'Service Name is required.' }, { status: 400 });
    }

    const finalSlug = (body.slug || serviceName)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    // Save all uploaded images to disk
    const [savedBanner, savedFeature, savedImage1, savedImage2] = await Promise.all([
      saveBase64File(body.banner, 'banner', 'services'),
      saveBase64File(body.feature || body.featuredImage, 'feature', 'services'),
      saveBase64File(body.image1, 'img1', 'services'),
      saveBase64File(body.image2, 'img2', 'services'),
    ]);

    const created = await createService({
      name: serviceName.trim(),
      title: serviceName.trim(),
      slug: finalSlug,
      category: body.category || body.subtitle || 'Web Development',
      subtitle: body.category || body.subtitle || 'Web Development',
      banner: savedBanner,
      feature: savedFeature,
      featuredImage: savedFeature || savedBanner || savedImage1 || 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80',
      image1: savedImage1,
      image2: savedImage2,
      metaTitle: body.metaTitle || serviceName.trim(),
      metaDescription: body.metaDescription || `${serviceName} services by Aarnik Technology.`,
      metaKeywords: body.metaKeywords || '',
      section1: body.section1 || '',
      section2: body.section2 || '',
      section3: body.section3 || '',
      section4: body.section4 || '',
      section5: body.section5 || '',
      order: Number(body.order !== undefined ? body.order : (body.sequence !== undefined ? body.sequence : 0)),
      isPublished: body.isPublished !== undefined ? Boolean(body.isPublished) : true,
    });

    try {
      revalidatePath('/services');
      revalidatePath('/service-list');
      revalidatePath('/admin/services');
      revalidatePath('/sitemap.xml');
      revalidatePath('/', 'layout');
      if (created?.slug) {
        revalidatePath(`/services/${created.slug}`);
      }
    } catch (e) {
      console.warn('Revalidation warning:', e);
    }

    return NextResponse.json({ success: true, data: created }, { status: 201 });
  } catch (error: any) {
    console.error('Create service error:', error);
    const msg = error?.message || 'Failed to create service';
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
