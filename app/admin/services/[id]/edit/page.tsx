import React from 'react';
import { notFound } from 'next/navigation';
import AdminEditServiceClient from '@/components/admin/AdminEditServiceClient';
import { getServiceById, getServiceCategoriesAdmin } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Edit Service - Aarnik Admin',
};

interface EditServicePageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditServicePage({ params }: EditServicePageProps) {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId)) {
    notFound();
  }

  const [service, categories] = await Promise.all([
    getServiceById(numId),
    getServiceCategoriesAdmin(),
  ]);

  if (!service) {
    notFound();
  }

  return (
    <AdminEditServiceClient
      initialService={service}
      initialCategories={categories}
    />
  );
}
