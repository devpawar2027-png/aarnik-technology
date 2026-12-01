import React from 'react';
import AdminUniversityFormClient from '@/components/admin/AdminUniversityFormClient';

export const metadata = {
  title: 'Add University - Aarnik Admin',
};

export default function AdminUniversityCreatePage() {
  return <AdminUniversityFormClient isEdit={false} />;
}
