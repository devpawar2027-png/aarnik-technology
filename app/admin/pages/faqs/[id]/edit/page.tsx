import React from 'react';
import { notFound } from 'next/navigation';
import { getGlobalFAQById } from '@/lib/management-service-phase2';
import AdminGlobalFAQFormClient from '@/components/admin/AdminGlobalFAQFormClient';

export const metadata = {
  title: 'Edit FAQ Question - Aarnik Admin',
};

export default async function AdminGlobalFAQEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const faq = await getGlobalFAQById(id);

  if (!faq) {
    notFound();
  }

  return <AdminGlobalFAQFormClient initialFAQ={faq} isEdit={true} />;
}
