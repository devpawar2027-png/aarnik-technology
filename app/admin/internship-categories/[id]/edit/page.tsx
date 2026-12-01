import React from 'react';
import { notFound } from 'next/navigation';
import AdminInternshipCategoryFormClient from '@/components/admin/AdminInternshipCategoryFormClient';
import { getInternshipCategoryById } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Edit Internship Category - Aarnik Admin',
};

interface EditCategoryPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditInternshipCategoryPage({ params }: EditCategoryPageProps) {
  const { id } = await params;
  const numId = Number(id);

  if (isNaN(numId)) {
    notFound();
  }

  const category = await getInternshipCategoryById(numId);
  if (!category) {
    notFound();
  }

  return <AdminInternshipCategoryFormClient initialCategory={category} mode="edit" />;
}
