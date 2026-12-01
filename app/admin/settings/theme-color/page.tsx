import React from 'react';
import { getThemeColorSettings } from '@/lib/management-service-phase3';
import AdminThemeColorClient from '@/components/admin/AdminThemeColorClient';

export const metadata = {
  title: 'Theme Color - Aarnik Admin',
};

export default async function AdminThemeColorPage() {
  const theme = await getThemeColorSettings();
  return <AdminThemeColorClient initialTheme={theme} />;
}
