import { NextRequest, NextResponse } from 'next/server';
import { runCronjobNow } from '@/lib/management-service-phase3';

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const result = await runCronjobNow(Number(id));
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.message }, { status: 404 });
    }
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
