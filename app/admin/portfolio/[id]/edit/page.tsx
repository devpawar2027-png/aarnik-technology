import React from 'react';
import { notFound } from 'next/navigation';
import AdminPortfolioFormClient from '@/components/admin/AdminPortfolioFormClient';
import { getPortfolioProjectById, getPortfolioCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Portfolio - Aarnik Admin',
};

export default async function EditPortfolioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const [project, categories] = await Promise.all([
    getPortfolioProjectById(id),
    getPortfolioCategoriesAdmin(),
  ]);

  if (!project) return notFound();

  return (
    <AdminPortfolioFormClient
      initialProject={project}
      categories={categories}
      isEditMode={true}
    />
  );
}
