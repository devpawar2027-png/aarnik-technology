import React from 'react';
import { getWorkshopsAdmin } from '@/lib/management-service-phase2';
import AdminWorkshopsManager from '@/components/admin/AdminWorkshopsManager';

export const metadata = {
  title: 'Workshop Management - Aarnik Admin',
};

export default async function AdminWorkshopsPage() {
  const workshops = await getWorkshopsAdmin();
  return <AdminWorkshopsManager initialWorkshops={workshops} />;
}
