import React from 'react';
import { getInfrastructureData } from '@/lib/company-pages-service';
import AdminInfrastructureManager from '@/components/admin/AdminInfrastructureManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Infrastructure Management - Aarnik Admin',
};

export default async function AdminInfrastructurePage() {
  const infraData = await getInfrastructureData();
  return <AdminInfrastructureManager initialData={infraData} />;
}
