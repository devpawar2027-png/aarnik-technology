import React from 'react';
import { getReceiveMailsAdmin } from '@/lib/management-service-phase3';
import AdminReceiveMailManager from '@/components/admin/AdminReceiveMailManager';

export const metadata = {
  title: 'Receive Mail - Aarnik Admin',
};

export default async function AdminReceiveMailPage() {
  const records = await getReceiveMailsAdmin();
  return <AdminReceiveMailManager initialRecords={records} />;
}
