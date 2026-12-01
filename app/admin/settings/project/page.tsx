import React from 'react';
import { getProjectSettings } from '@/lib/management-service-phase3';
import AdminProjectSettingsClient from '@/components/admin/AdminProjectSettingsClient';

export const metadata = {
  title: 'Edit Project Details - Aarnik Admin',
};

export default async function AdminProjectSettingsPage() {
  const settings = await getProjectSettings();
  return <AdminProjectSettingsClient initialSettings={settings} />;
}
