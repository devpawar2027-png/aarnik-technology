import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getInfrastructureData, updateInfrastructureData } from '@/lib/company-pages-service';
import { saveBase64File } from '@/lib/file-upload';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const isAuth = await verifyAdminSession();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const data = await getInfrastructureData();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const isAuth = await verifyAdminSession();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();

    // Handle base64 image uploads if provided in banner or gallery
    if (body.banner?.bannerImage && body.banner.bannerImage.startsWith('data:')) {
      body.banner.bannerImage = await saveBase64File(body.banner.bannerImage, 'infra-banner', 'infrastructure');
    }

    if (Array.isArray(body.gallery)) {
      for (const item of body.gallery) {
        if (item.imageUrl && item.imageUrl.startsWith('data:')) {
          item.imageUrl = await saveBase64File(item.imageUrl, 'infra-gallery', 'infrastructure');
        }
      }
    }

    const updated = await updateInfrastructureData(body);
    try {
      revalidatePath('/infrastructure');
      revalidatePath('/admin/pages/infrastructure');
    } catch (e) {}
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
