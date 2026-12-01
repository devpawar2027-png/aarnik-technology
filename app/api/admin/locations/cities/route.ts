import { NextRequest, NextResponse } from 'next/server';
import { getCitiesAdmin, addCity } from '@/lib/management-service-phase3';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const countryId = searchParams.get('countryId');
    const stateId = searchParams.get('stateId');
    const data = await getCitiesAdmin(
      countryId ? Number(countryId) : undefined,
      stateId ? Number(stateId) : undefined
    );
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.countryId || !body.stateId) {
      return NextResponse.json({ success: false, error: 'City name, country and state are required' }, { status: 400 });
    }
    const created = await addCity({
      name: body.name,
      countryId: Number(body.countryId),
      stateId: Number(body.stateId),
      sequence: body.sequence ? Number(body.sequence) : undefined,
      isDeparture: body.isDeparture ?? false,
    });
    return NextResponse.json({ success: true, data: created, message: 'City added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
