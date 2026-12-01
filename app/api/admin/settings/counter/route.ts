import { NextRequest, NextResponse } from 'next/server';
import { getCountersSettings, updateCountersSettings } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getCountersSettings();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const items = Array.isArray(body) ? body : body.counters || [];
    const updated = await updateCountersSettings(items);
    return NextResponse.json({ success: true, data: updated, message: 'Counter statistics updated successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  return PUT(req);
}
