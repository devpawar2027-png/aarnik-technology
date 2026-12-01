import { NextRequest, NextResponse } from 'next/server';
import { getDatabaseBackups, createDatabaseBackup } from '@/lib/management-service-phase3';

export async function GET() {
  try {
    const data = await getDatabaseBackups();
    return NextResponse.json({ success: true, data });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const newBackup = await createDatabaseBackup(body.type || 'Full Backup');
    return NextResponse.json({
      success: true,
      data: newBackup,
      message: `Database backup "${newBackup.filename}" generated successfully.`,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
