import React from 'react';
import { getEngagementModelData } from '@/lib/company-pages-service';
import AdminEngagementModelManager from '@/components/admin/AdminEngagementModelManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Engagement Model Management - Aarnik Admin',
};

export default async function AdminEngagementModelPage() {
  const engagementData = await getEngagementModelData();
  return <AdminEngagementModelManager initialData={engagementData} />;
}
