import React from 'react';
import AdminTechnologyFormClient from '@/components/admin/AdminTechnologyFormClient';

export const metadata = {
  title: 'Add Technology - Aarnik Admin',
};

export default function AdminTechnologyCreatePage() {
  return <AdminTechnologyFormClient isEdit={false} />;
}
