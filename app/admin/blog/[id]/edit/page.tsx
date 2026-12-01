import React from 'react';
import { notFound } from 'next/navigation';
import AdminBlogFormClient from '@/components/admin/AdminBlogFormClient';
import { getBlogPostById, getBlogCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Blog Article - Aarnik Admin',
};

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const [post, categories] = await Promise.all([
    getBlogPostById(id),
    getBlogCategoriesAdmin(),
  ]);

  if (!post) return notFound();

  return <AdminBlogFormClient initialPost={post} categories={categories} isEditMode={true} />;
}
