import { NextRequest, NextResponse } from 'next/server';
import { getPagesAdmin, addPageItem } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getPagesAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.slug) {
      return NextResponse.json({ success: false, error: 'Page name and slug are required' }, { status: 400 });
    }
    const created = await addPageItem(body);
    return NextResponse.json({ success: true, data: created, message: 'Page entry added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
