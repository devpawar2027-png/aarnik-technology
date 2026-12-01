import React from 'react';
import { notFound } from 'next/navigation';
import { getSliderById } from '@/lib/management-service-phase2';
import AdminSliderFormClient from '@/components/admin/AdminSliderFormClient';

export const metadata = {
  title: 'Edit Slider Banner - Aarnik Admin',
};

export default async function AdminSliderEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const slider = await getSliderById(id);

  if (!slider) {
    notFound();
  }

  return <AdminSliderFormClient initialSlider={slider} isEdit={true} />;
}
