import React from 'react';
import type { Metadata } from 'next';
import { getInternshipLandingData } from '@/lib/internship-landing-service';
import AdminInternshipLandingManager from '@/components/admin/AdminInternshipLandingManager';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Internship Landing Page | Aarnik Admin',
  description: 'Manage /internship-in-ahmedabad landing page sections, banners, benefits, and FAQ desk.',
};

export default async function AdminInternshipLandingPage() {
  const data = await getInternshipLandingData();
  return <AdminInternshipLandingManager initialData={data} />;
}
