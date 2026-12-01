import React from 'react';
import { getCountriesAdmin } from '@/lib/management-service-phase3';
import AdminCountriesManager from '@/components/admin/AdminCountriesManager';

export const metadata = {
  title: 'Country - Aarnik Admin',
};

export default async function AdminCountryLocationsPage() {
  const countries = await getCountriesAdmin();
  return <AdminCountriesManager initialCountries={countries} />;
}
