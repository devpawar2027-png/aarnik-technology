import React from 'react';
import { getTeamData } from '@/lib/company-pages-service';
import AdminTeamManager from '@/components/admin/AdminTeamManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Team Management - Aarnik Admin',
};

export default async function AdminTeamPage() {
  const teamData = await getTeamData();
  return <AdminTeamManager initialData={teamData} />;
}
