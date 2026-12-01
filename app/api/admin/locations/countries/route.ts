import { NextRequest, NextResponse } from 'next/server';
import { getCountriesAdmin, addCountry } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getCountriesAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name) {
      return NextResponse.json({ success: false, error: 'Country name is required' }, { status: 400 });
    }
    const created = await addCountry(body);
    return NextResponse.json({ success: true, data: created, message: 'Country added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
