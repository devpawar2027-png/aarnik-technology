import { NextRequest, NextResponse } from 'next/server';
import { getReceiveMailsAdmin, addReceiveMail } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getReceiveMailsAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.email) {
      return NextResponse.json({ success: false, error: 'Email address is required' }, { status: 400 });
    }
    const created = await addReceiveMail(body.email, body.label);
    return NextResponse.json({ success: true, data: created, message: 'Mail recipient added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
