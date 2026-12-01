import React from 'react';
import { getAboutSectionsAdmin } from '@/lib/management-service-phase2';
import AdminAboutManager from '@/components/admin/AdminAboutManager';

export const metadata = {
  title: 'About Page Management - Aarnik Admin',
};

export default async function AdminAboutPage() {
  const sections = await getAboutSectionsAdmin();
  return <AdminAboutManager initialSections={sections} />;
}
