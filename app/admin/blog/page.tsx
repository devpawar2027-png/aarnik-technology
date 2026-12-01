import React from 'react';
import AdminBlogManager from '@/components/admin/AdminBlogManager';
import { getBlogPostsAdmin, getBlogCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Blog - Aarnik Admin',
};

export default async function AdminBlogPage() {
  const [posts, categories] = await Promise.all([
    getBlogPostsAdmin(),
    getBlogCategoriesAdmin(),
  ]);

  return <AdminBlogManager initialPosts={posts} categories={categories} />;
}
