import React from 'react';
import AdminProductsManager from '@/components/admin/AdminProductsManager';
import { getProductsAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Products - Aarnik Admin',
};

export default async function AdminProductsPage() {
  const products = await getProductsAdmin();
  return <AdminProductsManager initialProducts={products} />;
}
