import React from 'react';
import { notFound } from 'next/navigation';
import { getGalleryItemById, getGalleryCategoriesAdmin } from '@/lib/management-service-phase2';
import AdminGalleryFormClient from '@/components/admin/AdminGalleryFormClient';

export const metadata = {
  title: 'Edit Gallery Photo - Aarnik Admin',
};

export default async function AdminGalleryEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const [item, categories] = await Promise.all([
    getGalleryItemById(id),
    getGalleryCategoriesAdmin(),
  ]);

  if (!item) {
    notFound();
  }

  return <AdminGalleryFormClient initialItem={item} categories={categories} isEdit={true} />;
}
