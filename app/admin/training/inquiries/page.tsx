import React from 'react';
import AdminInquiryHub from '@/components/admin/AdminInquiryHub';
import { getTrainingInquiries } from '@/lib/training-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Training Inquiries - Aarnik Admin',
};

export default async function AdminTrainingInquiriesPage() {
  const trainingInquiries = await getTrainingInquiries();

  return (
    <AdminInquiryHub
      initialTrainingInquiries={trainingInquiries}
      defaultCategory="training"
      pageTitle="Training Inquiries"
      pageSubtitle="Review student applications and career counseling requests submitted from the IT Training Landing Page."
    />
  );
}
