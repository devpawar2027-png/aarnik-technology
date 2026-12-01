import React from 'react';
import AdminQRCodeFormClient from '@/components/admin/AdminQRCodeFormClient';

export const metadata = {
  title: 'Create QR Code - Aarnik Admin',
};

export default function AdminQRCodeCreatePage() {
  return <AdminQRCodeFormClient isEdit={false} />;
}
