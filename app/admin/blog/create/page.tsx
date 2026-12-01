import React from 'react';
import AdminBlogFormClient from '@/components/admin/AdminBlogFormClient';
import { getBlogCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Blog Article - Aarnik Admin',
};

export default async function AddBlogPage() {
  const categories = await getBlogCategoriesAdmin();
  return <AdminBlogFormClient categories={categories} isEditMode={false} />;
}
