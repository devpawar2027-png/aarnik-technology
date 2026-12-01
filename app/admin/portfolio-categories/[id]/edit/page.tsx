import React from 'react';
import { notFound } from 'next/navigation';
import AdminPortfolioCategoryFormClient from '@/components/admin/AdminPortfolioCategoryFormClient';
import { getPortfolioCategoryById } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Portfolio Category - Aarnik Admin',
};

export default async function EditPortfolioCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const category = await getPortfolioCategoryById(id);
  if (!category) return notFound();

  return <AdminPortfolioCategoryFormClient initialCategory={category} isEditMode={true} />;
}
