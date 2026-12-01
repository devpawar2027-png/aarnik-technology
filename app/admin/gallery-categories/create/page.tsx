import React from 'react';
import AdminGalleryCategoryFormClient from '@/components/admin/AdminGalleryCategoryFormClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Gallery Category - Aarnik Admin',
};

export default function AddGalleryCategoryPage() {
  return <AdminGalleryCategoryFormClient isEditMode={false} />;
}
