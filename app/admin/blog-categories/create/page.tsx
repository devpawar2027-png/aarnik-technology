import React from 'react';
import AdminBlogCategoryFormClient from '@/components/admin/AdminBlogCategoryFormClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Blog Category - Aarnik Admin',
};

export default function AddBlogCategoryPage() {
  return <AdminBlogCategoryFormClient isEditMode={false} />;
}
