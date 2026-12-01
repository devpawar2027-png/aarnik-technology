import React from 'react';
import AdminSliderFormClient from '@/components/admin/AdminSliderFormClient';

export const metadata = {
  title: 'Add Slider Banner - Aarnik Admin',
};

export default function AdminSliderCreatePage() {
  return <AdminSliderFormClient isEdit={false} />;
}
