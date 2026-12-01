import { NextRequest, NextResponse } from 'next/server';
import { getAdminUsers, addAdminUser } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getAdminUsers();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.email || !body.userTypeId) {
      return NextResponse.json({ success: false, error: 'Name, email and user type are required' }, { status: 400 });
    }
    const created = await addAdminUser(body);
    return NextResponse.json({ success: true, data: created, message: 'Admin user created successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
