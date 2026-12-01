import { NextRequest, NextResponse } from 'next/server';
import { updateUserTypePermissions } from '@/lib/management-service-phase3';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const permissions = body.permissions || body;
    const updated = await updateUserTypePermissions(Number(id), permissions);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'User type not found' }, { status: 404 });
    }
    return NextResponse.json({
      success: true,
      data: updated,
      message: `Permissions updated successfully for role ${updated.name}.`,
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
