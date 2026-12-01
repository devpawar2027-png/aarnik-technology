import React from 'react';
import { notFound } from 'next/navigation';
import { getTechnologyById } from '@/lib/management-service-phase2';
import AdminTechnologyFormClient from '@/components/admin/AdminTechnologyFormClient';

export const metadata = {
  title: 'Edit Technology - Aarnik Admin',
};

export default async function AdminTechnologyEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const technology = await getTechnologyById(id);

  if (!technology) {
    notFound();
  }

  return <AdminTechnologyFormClient initialTechnology={technology} isEdit={true} />;
}
