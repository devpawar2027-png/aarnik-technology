import React from 'react';
import AdminHiringPositionFormClient from '@/components/admin/AdminHiringPositionFormClient';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Add Hiring Position - Aarnik Admin',
};

export default function AddHiringPositionPage() {
  return <AdminHiringPositionFormClient isEditMode={false} />;
}
