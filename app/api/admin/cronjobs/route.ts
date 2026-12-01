import { NextRequest, NextResponse } from 'next/server';
import { getCronjobsAdmin, addCronjob } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getCronjobsAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.command) {
      return NextResponse.json({ success: false, error: 'Cronjob name and command are required' }, { status: 400 });
    }
    const created = await addCronjob(body);
    return NextResponse.json({ success: true, data: created, message: 'Cronjob created successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
