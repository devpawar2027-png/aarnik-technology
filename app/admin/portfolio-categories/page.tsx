import React from 'react';
import AdminPortfolioCategoriesManager from '@/components/admin/AdminPortfolioCategoriesManager';
import { getPortfolioCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Portfolio Categories - Aarnik Admin',
};

export default async function AdminPortfolioCategoriesPage() {
  const categories = await getPortfolioCategoriesAdmin();
  return <AdminPortfolioCategoriesManager initialCategories={categories} />;
}
