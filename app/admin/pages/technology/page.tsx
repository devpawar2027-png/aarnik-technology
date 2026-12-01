import React from 'react';
import { getTechnologiesAdmin } from '@/lib/management-service-phase2';
import AdminTechnologiesManager from '@/components/admin/AdminTechnologiesManager';

export const metadata = {
  title: 'Technology Management - Aarnik Admin',
};

export default async function AdminTechnologiesPage() {
  const technologies = await getTechnologiesAdmin();
  return <AdminTechnologiesManager initialTechnologies={technologies} />;
}
