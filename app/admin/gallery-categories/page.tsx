import React from 'react';
import AdminGalleryCategoriesManager from '@/components/admin/AdminGalleryCategoriesManager';
import { getGalleryCategoriesAdmin } from '@/lib/management-service-phase2';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Gallery Categories - Aarnik Admin',
};

export default async function AdminGalleryCategoriesPage() {
  const categories = await getGalleryCategoriesAdmin();
  return <AdminGalleryCategoriesManager initialCategories={categories} />;
}
