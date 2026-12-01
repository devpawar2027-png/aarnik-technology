import { NextRequest, NextResponse } from 'next/server';
import { restoreDatabaseBackup, deleteDatabaseBackup } from '@/lib/management-service-phase3';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const result = await restoreDatabaseBackup(id);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.message }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: result.message });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const deleted = await deleteDatabaseBackup(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Backup not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'Backup file removed from registry.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
