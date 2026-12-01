import React from 'react';
import { notFound } from 'next/navigation';
import { getUniversityById } from '@/lib/management-service-phase2';
import AdminUniversityFormClient from '@/components/admin/AdminUniversityFormClient';

export const metadata = {
  title: 'Edit University - Aarnik Admin',
};

export default async function AdminUniversityEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const university = await getUniversityById(id);

  if (!university) {
    notFound();
  }

  return <AdminUniversityFormClient initialUniversity={university} isEdit={true} />;
}
