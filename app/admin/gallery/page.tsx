import React from 'react';
import { getGalleryItemsAdmin, getGalleryCategoriesAdmin } from '@/lib/management-service-phase2';
import AdminGalleryManager from '@/components/admin/AdminGalleryManager';

export const metadata = {
  title: 'Gallery Management - Aarnik Admin',
};

export default async function AdminGalleryPage() {
  const [items, categories] = await Promise.all([
    getGalleryItemsAdmin(),
    getGalleryCategoriesAdmin(),
  ]);

  return <AdminGalleryManager initialItems={items} categories={categories} />;
}
