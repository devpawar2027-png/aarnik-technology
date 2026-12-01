import React from 'react';
import { notFound } from 'next/navigation';
import AdminProductFormClient from '@/components/admin/AdminProductFormClient';
import { getProductById } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Edit Product - Aarnik Admin',
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const product = await getProductById(id);
  if (!product) return notFound();

  return <AdminProductFormClient initialProduct={product} isEditMode={true} />;
}
