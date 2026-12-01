import React from 'react';
import { getPagesAdmin } from '@/lib/management-service-phase3';
import AdminPagesManager from '@/components/admin/AdminPagesManager';

export const metadata = {
  title: 'Pages - Aarnik Admin',
};

export default async function AdminUserPagesPermissionPage() {
  const pages = await getPagesAdmin();
  return <AdminPagesManager initialPages={pages} />;
}
