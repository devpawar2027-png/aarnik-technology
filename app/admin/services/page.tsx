import React from 'react';
import AdminServicesManager from '@/components/admin/AdminServicesManager';
import { getAllServicesAdmin, isServicesDatabaseAvailable } from '@/lib/db';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Services Management - Aarnik Admin',
};

export default async function AdminServicesPage() {
  const [services, dbAvailable] = await Promise.all([
    getAllServicesAdmin(),
    isServicesDatabaseAvailable(),
  ]);

  return <AdminServicesManager initialServices={services} dbAvailable={dbAvailable} />;
}
