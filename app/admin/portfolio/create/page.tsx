import React from 'react';
import AdminPortfolioFormClient from '@/components/admin/AdminPortfolioFormClient';
import { getPortfolioCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Portfolio - Aarnik Admin',
};

export default async function AddPortfolioPage() {
  const categories = await getPortfolioCategoriesAdmin();
  return <AdminPortfolioFormClient categories={categories} isEditMode={false} />;
}
