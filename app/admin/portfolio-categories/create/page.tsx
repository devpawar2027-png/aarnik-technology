import React from 'react';
import AdminPortfolioCategoryFormClient from '@/components/admin/AdminPortfolioCategoryFormClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Portfolio Category - Aarnik Admin',
};

export default function AddPortfolioCategoryPage() {
  return <AdminPortfolioCategoryFormClient isEditMode={false} />;
}
