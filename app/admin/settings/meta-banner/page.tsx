import React from 'react';
import { getMetaBannersAdmin } from '@/lib/management-service-phase3';
import AdminMetaBannerManager from '@/components/admin/AdminMetaBannerManager';

export const metadata = {
  title: 'Meta & Banner - Aarnik Admin',
};

export default async function AdminMetaBannerPage() {
  const records = await getMetaBannersAdmin();
  return <AdminMetaBannerManager initialRecords={records} />;
}
