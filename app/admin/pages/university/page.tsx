import React from 'react';
import { getUniversitiesAdmin } from '@/lib/management-service-phase2';
import AdminUniversitiesManager from '@/components/admin/AdminUniversitiesManager';

export const metadata = {
  title: 'University Management - Aarnik Admin',
};

export default async function AdminUniversitiesPage() {
  const universities = await getUniversitiesAdmin();
  return <AdminUniversitiesManager initialUniversities={universities} />;
}
