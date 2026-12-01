import React from 'react';
import AdminWorkshopFormClient from '@/components/admin/AdminWorkshopFormClient';

export const metadata = {
  title: 'Add Workshop - Aarnik Admin',
};

export default function AdminWorkshopCreatePage() {
  return <AdminWorkshopFormClient isEdit={false} />;
}
