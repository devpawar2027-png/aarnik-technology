import React from 'react';
import { getQRCodesAdmin } from '@/lib/management-service-phase2';
import AdminQRCodesManager from '@/components/admin/AdminQRCodesManager';

export const metadata = {
  title: 'QR Code Management - Aarnik Admin',
};

export default async function AdminQRCodesPage() {
  const qrCodes = await getQRCodesAdmin();
  return <AdminQRCodesManager initialQRCodes={qrCodes} />;
}
