import React from 'react';
import { getCitiesAdmin, getCountriesAdmin, getStatesAdmin } from '@/lib/management-service-phase3';
import AdminCitiesManager from '@/components/admin/AdminCitiesManager';

export const metadata = {
  title: 'City - Aarnik Admin',
};

export default async function AdminCityLocationsPage() {
  const [cities, countries, states] = await Promise.all([
    getCitiesAdmin(),
    getCountriesAdmin(),
    getStatesAdmin(),
  ]);

  return <AdminCitiesManager initialCities={cities} countries={countries} states={states} />;
}
