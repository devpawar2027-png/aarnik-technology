import { NextRequest, NextResponse } from 'next/server';
import { getMetaBannersAdmin, addMetaBanner } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getMetaBannersAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.pageName || !body.metaTitle) {
      return NextResponse.json({ success: false, error: 'Page Name and Meta Title are required' }, { status: 400 });
    }
    const created = await addMetaBanner(body);
    return NextResponse.json({ success: true, data: created, message: 'Meta banner entry created successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
