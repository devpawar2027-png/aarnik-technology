import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getEngagementModelData, updateEngagementModelData } from '@/lib/company-pages-service';
import { saveBase64File } from '@/lib/file-upload';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const isAuth = await verifyAdminSession();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const data = await getEngagementModelData();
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

    if (body.banner?.bannerImage && body.banner.bannerImage.startsWith('data:')) {
      body.banner.bannerImage = await saveBase64File(body.banner.bannerImage, 'eng-banner', 'engagement');
    }

    const updated = await updateEngagementModelData(body);
    try {
      revalidatePath('/engagement-model');
      revalidatePath('/admin/pages/engagement-model');
    } catch (e) {}
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
