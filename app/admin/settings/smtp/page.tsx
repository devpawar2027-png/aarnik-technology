import React from 'react';
import { getSMTPSettings } from '@/lib/management-service-phase3';
import AdminSMTPSettingsClient from '@/components/admin/AdminSMTPSettingsClient';

export const metadata = {
  title: 'SMTP Setting - Aarnik Admin',
};

export default async function AdminSMTPPage() {
  const settings = await getSMTPSettings();
  return <AdminSMTPSettingsClient initialSettings={settings} />;
}
