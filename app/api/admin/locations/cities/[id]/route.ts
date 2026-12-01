import { NextRequest, NextResponse } from 'next/server';
import { updateCity, deleteCity } from '@/lib/management-service-phase3';

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await updateCity(Number(id), body);
    if (!updated) {
      return NextResponse.json({ success: false, error: 'City not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: updated, message: 'City updated successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  return PUT(req, { params });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const deleted = await deleteCity(Number(id));
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'City not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'City removed successfully.' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
