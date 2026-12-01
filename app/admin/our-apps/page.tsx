import React from 'react';
import { getOurAppsAdmin } from '@/lib/management-service-phase2';
import AdminOurAppsManager from '@/components/admin/AdminOurAppsManager';

export const metadata = {
  title: 'Our App Management - Aarnik Admin',
};

export default async function AdminOurAppsPage() {
  const apps = await getOurAppsAdmin();
  return <AdminOurAppsManager initialApps={apps} />;
}
