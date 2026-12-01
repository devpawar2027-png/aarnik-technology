import React from 'react';
import { notFound } from 'next/navigation';
import { getClientById } from '@/lib/management-service-phase2';
import AdminClientFormClient from '@/components/admin/AdminClientFormClient';

export const metadata = {
  title: 'Edit Client - Aarnik Admin',
};

export default async function AdminClientEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const client = await getClientById(id);

  if (!client) {
    notFound();
  }

  return <AdminClientFormClient initialClient={client} isEdit={true} />;
}
