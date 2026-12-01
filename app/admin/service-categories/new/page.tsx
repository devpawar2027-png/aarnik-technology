import React from 'react';
import AdminServiceCategoryFormClient from '@/components/admin/AdminServiceCategoryFormClient';

export const metadata = {
  title: 'Add Service Category - Aarnik Admin',
};

export default function AddServiceCategoryNewPage() {
  return <AdminServiceCategoryFormClient mode="create" />;
}
