import React from 'react';
import AdminCareerApplicationsManager from '@/components/admin/AdminCareerApplicationsManager';
import { getCareerApplicationsAdmin, getHiringPositionsAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'View Applications - Aarnik Admin',
};

export default async function AdminHiringApplicationsPage() {
  const [applications, positions] = await Promise.all([
    getCareerApplicationsAdmin(),
    getHiringPositionsAdmin(),
  ]);

  return (
    <AdminCareerApplicationsManager
      initialApplications={applications}
      positions={positions}
    />
  );
}
