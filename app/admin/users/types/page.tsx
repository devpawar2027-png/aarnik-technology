import React from 'react';
import { getUserTypesAdmin } from '@/lib/management-service-phase3';
import AdminUserTypesManager from '@/components/admin/AdminUserTypesManager';

export const metadata = {
  title: 'User Type - Aarnik Admin',
};

export default async function AdminUserTypesPage() {
  const records = await getUserTypesAdmin();
  return <AdminUserTypesManager initialRecords={records} />;
}
