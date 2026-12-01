import React from 'react';
import AdminInternshipsManager from '@/components/admin/AdminInternshipsManager';
import { getAllInternshipsAdmin, getInternshipDashboardStats } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Internship Dashboard & Management - Aarnik Admin',
};

export default async function AdminInternshipsPage() {
  const [internships, stats] = await Promise.all([
    getAllInternshipsAdmin(),
    getInternshipDashboardStats(),
  ]);

  return (
    <AdminInternshipsManager
      initialInternships={internships}
      stats={stats}
    />
  );
}

