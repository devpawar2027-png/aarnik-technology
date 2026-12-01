import React from 'react';
import { getDatabaseBackups } from '@/lib/management-service-phase3';
import AdminDatabaseManagerClient from '@/components/admin/AdminDatabaseManagerClient';

export const metadata = {
  title: 'Database Setting - Aarnik Admin',
};

export default async function AdminDatabaseSettingsPage() {
  const backups = await getDatabaseBackups();
  return <AdminDatabaseManagerClient initialBackups={backups} />;
}
