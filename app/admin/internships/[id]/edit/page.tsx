import React from 'react';
import { notFound } from 'next/navigation';
import AdminEditInternshipClient from '@/components/admin/AdminEditInternshipClient';
import { getInternshipById, getInternshipCategoriesAdmin } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Edit Internship - Aarnik Admin',
};

interface EditInternshipPageProps {
  params: Promise<{ id: string }>;
}

export default async function AdminEditInternshipPage({ params }: EditInternshipPageProps) {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId)) {
    notFound();
  }

  const [internship, categories] = await Promise.all([
    getInternshipById(numId),
    getInternshipCategoriesAdmin(),
  ]);

  if (!internship) {
    notFound();
  }

  return (
    <AdminEditInternshipClient
      initialInternship={internship}
      initialCategories={categories}
    />
  );
}
