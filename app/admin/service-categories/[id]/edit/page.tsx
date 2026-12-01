import React from 'react';
import { notFound } from 'next/navigation';
import AdminServiceCategoryFormClient from '@/components/admin/AdminServiceCategoryFormClient';
import { getServiceCategoryById } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Edit Service Category - Aarnik Admin',
};

interface EditCategoryPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditServiceCategoryPage({ params }: EditCategoryPageProps) {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId)) {
    notFound();
  }

  const category = await getServiceCategoryById(numId);
  if (!category) {
    notFound();
  }

  return <AdminServiceCategoryFormClient initialCategory={category} mode="edit" />;
}
