import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getCeoPageData, updateCeoPageData } from '@/lib/ceo-service';
import { saveBase64File } from '@/lib/file-upload';

export async function GET(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const ceoData = await getCeoPageData();
    return NextResponse.json({ success: true, data: ceoData });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to load CEO data' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();

    // Handle base64 uploads for Banner
    if (body.banner?.bannerImage && body.banner.bannerImage.startsWith('data:')) {
      body.banner.bannerImage = await saveBase64File(body.banner.bannerImage, 'ceo-banner', 'ceo');
    }

    // Handle base64 uploads for CEO Profile
    if (body.about?.profileImage && body.about.profileImage.startsWith('data:')) {
      body.about.profileImage = await saveBase64File(body.about.profileImage, 'ceo-profile', 'ceo');
    }

    // Handle base64 uploads for Video Thumbnail
    if (body.messageVideo?.thumbnail && body.messageVideo.thumbnail.startsWith('data:')) {
      body.messageVideo.thumbnail = await saveBase64File(body.messageVideo.thumbnail, 'ceo-video-thumb', 'ceo');
    }

    // Handle base64 uploads for any strength cards
    if (body.strengths && Array.isArray(body.strengths)) {
      for (let i = 0; i < body.strengths.length; i++) {
        if (body.strengths[i].image && body.strengths[i].image.startsWith('data:')) {
          body.strengths[i].image = await saveBase64File(
            body.strengths[i].image,
            `ceo-strength-${i + 1}`,
            'ceo'
          );
        }
      }
    }

    const updated = await updateCeoPageData(body);

    // Revalidate public and admin routes
    try {
      revalidatePath('/ceo');
      revalidatePath('/company/ceo');
      revalidatePath('/admin/pages/ceo');
    } catch (e) {}

    return NextResponse.json({ success: true, data: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Failed to update CEO page' }, { status: 500 });
  }
}
