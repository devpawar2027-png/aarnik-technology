import React from 'react';
import { getProjectScriptsAdmin } from '@/lib/management-service-phase3';
import AdminProjectScriptsManager from '@/components/admin/AdminProjectScriptsManager';

export const metadata = {
  title: 'Project Scripts - Aarnik Admin',
};

export default async function AdminProjectScriptsPage() {
  const records = await getProjectScriptsAdmin();
  return <AdminProjectScriptsManager initialRecords={records} />;
}
