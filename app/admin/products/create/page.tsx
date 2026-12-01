import React from 'react';
import AdminProductFormClient from '@/components/admin/AdminProductFormClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Product - Aarnik Admin',
};

export default function AddProductPage() {
  return <AdminProductFormClient isEditMode={false} />;
}
