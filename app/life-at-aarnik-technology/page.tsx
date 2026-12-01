import React from 'react';
import type { Metadata } from 'next';
import { getGalleryCategoriesAdmin, getGalleryItemsAdmin } from '@/lib/management-service-phase2';
import LifeAtCompanyClient from '@/components/gallery/LifeAtCompanyClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Life at Aarnik Technology - Campus Culture & Photo Gallery',
  description:
    'Experience life at Aarnik Technology: workplace culture, celebrations, team hackathons, and engineering milestones at our Ahmedabad tech center.',
  keywords: [
    'Life at Aarnik Technology',
    'Aarnik Culture',
    'Tech Work Environment Ahmedabad',
    'Engineering Hackathons',
  ],
};

export default async function LifeAtCompanyPage() {
  const [categories, photos] = await Promise.all([
    getGalleryCategoriesAdmin().catch(() => []),
    getGalleryItemsAdmin().catch(() => []),
  ]);

  return <LifeAtCompanyClient categories={categories} photos={photos} />;
}
