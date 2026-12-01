import { NextRequest, NextResponse } from 'next/server';
import { getSocialMediaSettings, updateSocialMediaSettings } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getSocialMediaSettings();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = await updateSocialMediaSettings(body);
    return NextResponse.json({ success: true, data: updated, message: 'Social media links updated successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  return PUT(req);
}
