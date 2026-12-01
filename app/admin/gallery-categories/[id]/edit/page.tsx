import React from 'react';
import { notFound } from 'next/navigation';
import AdminGalleryCategoryFormClient from '@/components/admin/AdminGalleryCategoryFormClient';
import { getGalleryCategoryById } from '@/lib/management-service-phase2';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Gallery Category - Aarnik Admin',
};

export default async function EditGalleryCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const category = await getGalleryCategoryById(id);
  if (!category) return notFound();

  return <AdminGalleryCategoryFormClient initialCategory={category} isEditMode={true} />;
}
