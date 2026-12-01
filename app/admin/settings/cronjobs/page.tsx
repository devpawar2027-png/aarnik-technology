import React from 'react';
import { getCronjobsAdmin } from '@/lib/management-service-phase3';
import AdminCronjobsManager from '@/components/admin/AdminCronjobsManager';

export const metadata = {
  title: 'Cronjobs - Aarnik Admin',
};

export default async function AdminCronjobsPage() {
  const records = await getCronjobsAdmin();
  return <AdminCronjobsManager initialRecords={records} />;
}
