import React from 'react';
import { notFound } from 'next/navigation';
import { getAboutPageData } from '@/lib/about-service';
import AdminAboutFormClient from '@/components/admin/AdminAboutFormClient';

export const metadata = {
  title: 'Edit About Content - Aarnik Admin',
};

export default async function AdminAboutEditPage() {
  const aboutData = await getAboutPageData();

  if (!aboutData) {
    notFound();
  }

  return <AdminAboutFormClient initialSection={aboutData} />;
}
