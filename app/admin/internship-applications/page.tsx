import React from 'react';
import AdminInternshipApplicationsManager from '@/components/admin/AdminInternshipApplicationsManager';
import { getAllInternshipApplications } from '@/lib/internship-service';

export const metadata = {
  title: 'Internship Applications - Aarnik Admin',
};

export default async function AdminInternshipApplicationsPage() {
  const applications = await getAllInternshipApplications();

  return <AdminInternshipApplicationsManager initialApplications={applications} />;
}

