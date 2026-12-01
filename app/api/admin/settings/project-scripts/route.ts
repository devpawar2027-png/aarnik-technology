import { NextRequest, NextResponse } from 'next/server';
import { getProjectScriptsAdmin, addProjectScript } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getProjectScriptsAdmin();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body.name || !body.location || !body.scriptCode) {
      return NextResponse.json({ success: false, error: 'Name, Location and Script Code are required' }, { status: 400 });
    }
    const created = await addProjectScript(body);
    return NextResponse.json({ success: true, data: created, message: 'Project script added successfully.' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
