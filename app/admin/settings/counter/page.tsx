import React from 'react';
import { getCountersSettings } from '@/lib/management-service-phase3';
import AdminCounterClient from '@/components/admin/AdminCounterClient';

export const metadata = {
  title: 'Edit Counter - Aarnik Admin',
};

export default async function AdminCounterPage() {
  const counters = await getCountersSettings();
  return <AdminCounterClient initialCounters={counters} />;
}
