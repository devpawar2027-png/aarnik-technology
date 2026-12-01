import React from 'react';
import AdminHiringPositionsManager from '@/components/admin/AdminHiringPositionsManager';
import { getHiringPositionsAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Hiring Positions - Aarnik Admin',
};

export default async function AdminHiringPositionsPage() {
  const positions = await getHiringPositionsAdmin();
  return <AdminHiringPositionsManager initialPositions={positions} />;
}
