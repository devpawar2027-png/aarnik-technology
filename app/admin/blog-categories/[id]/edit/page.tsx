import React from 'react';
import { notFound } from 'next/navigation';
import AdminBlogCategoryFormClient from '@/components/admin/AdminBlogCategoryFormClient';
import { getBlogCategoryById } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Blog Category - Aarnik Admin',
};

export default async function EditBlogCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const category = await getBlogCategoryById(id);
  if (!category) return notFound();

  return <AdminBlogCategoryFormClient initialCategory={category} isEditMode={true} />;
}
