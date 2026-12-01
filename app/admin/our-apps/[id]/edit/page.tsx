import React from 'react';
import { notFound } from 'next/navigation';
import { getOurAppById } from '@/lib/management-service-phase2';
import AdminOurAppFormClient from '@/components/admin/AdminOurAppFormClient';

export const metadata = {
  title: 'Edit Application - Aarnik Admin',
};

export default async function AdminOurAppEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const app = await getOurAppById(id);

  if (!app) {
    notFound();
  }

  return <AdminOurAppFormClient initialApp={app} isEdit={true} />;
}
