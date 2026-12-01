import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getTeamData, updateTeamData } from '@/lib/company-pages-service';
import { saveBase64File } from '@/lib/file-upload';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const isAuth = await verifyAdminSession();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const data = await getTeamData();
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
      body.banner.bannerImage = await saveBase64File(body.banner.bannerImage, 'team-banner', 'team');
    }

    if (Array.isArray(body.members)) {
      for (const m of body.members) {
        if (m.avatarUrl && m.avatarUrl.startsWith('data:')) {
          m.avatarUrl = await saveBase64File(m.avatarUrl, 'team-member', 'team');
        }
      }
    }

    const updated = await updateTeamData(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
