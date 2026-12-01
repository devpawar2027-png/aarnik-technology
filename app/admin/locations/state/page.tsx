import React from 'react';
import { getStatesAdmin, getCountriesAdmin } from '@/lib/management-service-phase3';
import AdminStatesManager from '@/components/admin/AdminStatesManager';

export const metadata = {
  title: 'State - Aarnik Admin',
};

export default async function AdminStateLocationsPage() {
  const [states, countries] = await Promise.all([
    getStatesAdmin(),
    getCountriesAdmin(),
  ]);

  return <AdminStatesManager initialStates={states} countries={countries} />;
}
