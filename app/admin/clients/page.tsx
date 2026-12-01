import React from 'react';
import { getClientsAdmin } from '@/lib/management-service-phase2';
import AdminClientsManager from '@/components/admin/AdminClientsManager';

export const metadata = {
  title: 'Client Management - Aarnik Admin',
};

export default async function AdminClientsPage() {
  const clients = await getClientsAdmin();
  return <AdminClientsManager initialClients={clients} />;
}
