import React from 'react';
import AdminServiceCategoriesManager from '@/components/admin/AdminServiceCategoriesManager';
import { getServiceCategoriesAdmin } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Service Category - Aarnik Admin',
};

export default async function ServiceCategoriesPage() {
  const categories = await getServiceCategoriesAdmin();

  return <AdminServiceCategoriesManager initialCategories={categories} />;
}
