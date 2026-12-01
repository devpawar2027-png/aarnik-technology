import React from 'react';
import { getCeoPageData } from '@/lib/ceo-service';
import AdminCeoManager from '@/components/admin/AdminCeoManager';

export const metadata = {
  title: 'CEO Page Management - Aarnik Admin',
};

export default async function AdminCeoPage() {
  const ceoData = await getCeoPageData();
  return <AdminCeoManager initialData={ceoData} />;
}
