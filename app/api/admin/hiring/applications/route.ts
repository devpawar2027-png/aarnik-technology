import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getCareerApplicationsAdmin } from '@/lib/management-service';

export async function GET() {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const applications = await getCareerApplicationsAdmin();
  return NextResponse.json({ success: true, applications });
}
