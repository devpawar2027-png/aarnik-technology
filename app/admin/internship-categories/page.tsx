import React from 'react';
import AdminInternshipCategoriesManager from '@/components/admin/AdminInternshipCategoriesManager';
import { getInternshipCategoriesAdmin } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Internship Categories - Aarnik Admin',
};

export default async function AdminInternshipCategoriesPage() {
  const categories = await getInternshipCategoriesAdmin();

  return <AdminInternshipCategoriesManager initialCategories={categories} />;
}

