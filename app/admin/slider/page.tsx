import React from 'react';
import { getSlidersAdmin } from '@/lib/management-service-phase2';
import AdminSliderManager from '@/components/admin/AdminSliderManager';

export const metadata = {
  title: 'Slider Management - Aarnik Admin',
};

export default async function AdminSliderPage() {
  const sliders = await getSlidersAdmin();
  return <AdminSliderManager initialSliders={sliders} />;
}
