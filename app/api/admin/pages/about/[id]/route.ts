import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { verifyAdminSession } from '@/lib/auth';
import { getAboutSectionById, updateAboutSection } from '@/lib/management-service-phase2';
import { getAboutPageData, updateAboutPageData } from '@/lib/about-service';
import { saveBase64File } from '@/lib/file-upload';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const aboutData = await getAboutPageData();
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const section = await getAboutSectionById(id);

  return NextResponse.json({
    success: true,
    data: aboutData,
    section: section || aboutData,
  });
}

export async function PUT(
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
    const body = await req.json();

    // Handle base64 image saving if provided in payload
    if (body.banner?.bannerImage && body.banner.bannerImage.startsWith('data:')) {
      body.banner.bannerImage = await saveBase64File(body.banner.bannerImage, 'about-banner', 'about');
    }
    if (body.introduction?.image && body.introduction.image.startsWith('data:')) {
      body.introduction.image = await saveBase64File(body.introduction.image, 'about-intro', 'about');
    }
    if (body.whatWeDo?.image && body.whatWeDo.image.startsWith('data:')) {
      body.whatWeDo.image = await saveBase64File(body.whatWeDo.image, 'what-we-do', 'about');
    }
    if (body.industryServe?.image && body.industryServe.image.startsWith('data:')) {
      body.industryServe.image = await saveBase64File(body.industryServe.image, 'industry-serve', 'about');
    }

    // Update in about-service
    const updatedAbout = await updateAboutPageData(body);

    // Also update legacy section store for backward compatibility
    await updateAboutSection(id, {
      heading: body.introduction?.heading || body.heading,
      subtitle: body.introduction?.badge || body.subtitle,
      companyIntroduction: body.introduction?.description || body.companyIntroduction,
      aboutDescription: body.profile?.paragraphs?.join('\n\n') || body.aboutDescription,
      missionHeading: body.principles?.mission?.heading || body.missionHeading,
      missionDescription: body.principles?.mission?.description || body.missionDescription,
      visionHeading: body.principles?.vision?.heading || body.visionHeading,
      visionDescription: body.principles?.vision?.description || body.visionDescription,
      status: body.status || 'Active',
    });

    // Revalidate public and admin routes
    try {
      revalidatePath('/about');
      revalidatePath('/admin/pages/about');
    } catch (e) {}

    return NextResponse.json({ success: true, data: updatedAbout, section: updatedAbout });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Update failed' }, { status: 500 });
  }
}
