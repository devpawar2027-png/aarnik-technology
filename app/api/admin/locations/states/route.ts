import { NextRequest, NextResponse } from 'next/server';
import { getStatesAdmin, addState } from '@/lib/management-service-phase3';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const countryId = searchParams.get('countryId');
    const data = await getStatesAdmin(countryId ? Number(countryId) : undefined);
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.countryId) {
      return NextResponse.json({ success: false, error: 'State name and country are required' }, { status: 400 });
    }
    const created = await addState({
      name: body.name,
      countryId: Number(body.countryId),
      sequence: body.sequence ? Number(body.sequence) : undefined,
    });
    return NextResponse.json({ success: true, data: created, message: 'State added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
