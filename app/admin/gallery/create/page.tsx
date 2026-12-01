import React from 'react';
import { getGalleryCategoriesAdmin } from '@/lib/management-service-phase2';
import AdminGalleryFormClient from '@/components/admin/AdminGalleryFormClient';

export const metadata = {
  title: 'Add Gallery Photo - Aarnik Admin',
};

export default async function AdminGalleryCreatePage() {
  const categories = await getGalleryCategoriesAdmin();
  return <AdminGalleryFormClient categories={categories} isEdit={false} />;
}
