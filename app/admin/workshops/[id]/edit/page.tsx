import React from 'react';
import { notFound } from 'next/navigation';
import { getWorkshopById } from '@/lib/management-service-phase2';
import AdminWorkshopFormClient from '@/components/admin/AdminWorkshopFormClient';

export const metadata = {
  title: 'Edit Workshop - Aarnik Admin',
};

export default async function AdminWorkshopEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const workshop = await getWorkshopById(id);

  if (!workshop) {
    notFound();
  }

  return <AdminWorkshopFormClient initialWorkshop={workshop} isEdit={true} />;
}
