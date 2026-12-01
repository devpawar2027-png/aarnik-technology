import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getInternshipLandingData, updateInternshipLandingData } from '@/lib/internship-landing-service';

export async function GET() {
  try {
    const data = await getInternshipLandingData();
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateInternshipLandingData(body);
    try {
      revalidatePath('/internship-in-ahmedabad');
      revalidatePath('/admin/internships/landing-page');
    } catch (e) {}
    return NextResponse.json({ success: true, data: updated, message: 'Landing page updated successfully' });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  return PUT(req);
}
