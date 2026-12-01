import React from 'react';
import AdminBlogCategoriesManager from '@/components/admin/AdminBlogCategoriesManager';
import { getBlogCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Blog Categories - Aarnik Admin',
};

export default async function AdminBlogCategoriesPage() {
  const categories = await getBlogCategoriesAdmin();
  return <AdminBlogCategoriesManager initialCategories={categories} />;
}
