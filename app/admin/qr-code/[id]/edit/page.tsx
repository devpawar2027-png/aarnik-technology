import React from 'react';
import { notFound } from 'next/navigation';
import { getQRCodeById } from '@/lib/management-service-phase2';
import AdminQRCodeFormClient from '@/components/admin/AdminQRCodeFormClient';

export const metadata = {
  title: 'Edit QR Code - Aarnik Admin',
};

export default async function AdminQRCodeEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const qr = await getQRCodeById(id);

  if (!qr) {
    notFound();
  }

  return <AdminQRCodeFormClient initialQR={qr} isEdit={true} />;
}
