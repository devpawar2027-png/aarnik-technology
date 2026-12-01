import React from 'react';
import AdminInternshipCategoryFormClient from '@/components/admin/AdminInternshipCategoryFormClient';

export const metadata = {
  title: 'Add Internship Category - Aarnik Admin',
};

export default function AddInternshipCategoryPage() {
  return <AdminInternshipCategoryFormClient mode="create" />;
}
