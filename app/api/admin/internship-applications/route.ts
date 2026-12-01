import { NextResponse } from 'next/server';
import { getAllInternshipApplications } from '@/lib/internship-service';
import { verifyAdminSession } from '@/lib/auth';

export async function GET(request: Request) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || undefined;
  const search = searchParams.get('search') || undefined;
  const internshipId = searchParams.get('internshipId') ? Number(searchParams.get('internshipId')) : undefined;

  try {
    const applications = await getAllInternshipApplications({
      status,
      search,
      internshipId,
    });
    return NextResponse.json({ success: true, data: applications });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

