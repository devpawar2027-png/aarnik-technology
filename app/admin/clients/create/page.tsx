import React from 'react';
import AdminClientFormClient from '@/components/admin/AdminClientFormClient';

export const metadata = {
  title: 'Add Client - Aarnik Admin',
};

export default function AdminClientCreatePage() {
  return <AdminClientFormClient isEdit={false} />;
}
