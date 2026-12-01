import React from 'react';
import { notFound } from 'next/navigation';
import AdminHiringPositionFormClient from '@/components/admin/AdminHiringPositionFormClient';
import { getHiringPositionById } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Hiring Position - Aarnik Admin',
};

export default async function EditHiringPositionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const position = await getHiringPositionById(id);
  if (!position) return notFound();

  return <AdminHiringPositionFormClient initialPosition={position} isEditMode={true} />;
}
