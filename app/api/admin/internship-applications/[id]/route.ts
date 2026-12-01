import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { updateInternshipApplicationStatus } from '@/lib/internship-service';
import { verifyAdminSession } from '@/lib/auth';

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    const { status, adminNotes } = await request.json();

    const updated = await updateInternshipApplicationStatus(numId, status, adminNotes);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteProps) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const numId = Number(id);

  try {
    if (prisma) {
      await prisma.internshipApplication.delete({
        where: { id: numId },
      });
      return NextResponse.json({ success: true, message: 'Application deleted successfully' });
    }
    return NextResponse.json({ error: 'Database service unavailable' }, { status: 500 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

