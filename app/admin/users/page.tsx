import React from 'react';
import { getAdminUsers, getUserTypesAdmin } from '@/lib/management-service-phase3';
import AdminUsersManager from '@/components/admin/AdminUsersManager';

export const metadata = {
  title: 'User - Aarnik Admin',
};

export default async function AdminUsersPage() {
  const [users, userTypes] = await Promise.all([
    getAdminUsers(),
    getUserTypesAdmin(),
  ]);

  return <AdminUsersManager initialUsers={users} userTypes={userTypes} />;
}
