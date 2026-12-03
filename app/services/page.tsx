import React from 'react';
import type { Metadata } from 'next';
import ServiceListingClient from '@/components/services/ServiceListingClient';
import { getServicesPaginated } from '@/lib/db';
import { buildPublicUrl, getPublicBaseUrl } from '@/lib/seo-slug';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Our Services - Aarnik Technology | Web, Mobile & Digital Marketing Solutions',
  description:
    'Explore Aarnik Technology full-cycle IT services: Web Development, Mobile Apps (Flutter, iOS, Android), Custom Software, and Digital Marketing. Delivering scalable solutions in Ahmedabad.',
  keywords: [
    'Aarnik Technology Services',
    'Web Development Ahmedabad',
    'Mobile App Development',
    'Flutter App Development',
    'React JS Development',
    'Custom Software ERP CRM',
    'Digital Marketing SEO',
    'IT Solutions Company Gujarat'
  ],
  alternates: {
    canonical: buildPublicUrl('/services'),
  },
  openGraph: {
    title: 'Technology Services - Aarnik Technology',
    description:
      'Full-cycle web development, mobile applications, bespoke software systems, and data-driven marketing services.',
    url: buildPublicUrl('/services'),
    siteName: 'Aarnik Technology',
    type: 'website',
  },
};

interface ServicesPageProps {
  searchParams: Promise<{
    category?: string;
    search?: string;
    page?: string;
  }>;
}

export default async function ServicesPage({ searchParams }: ServicesPageProps) {
  const resolvedParams = await searchParams;
  const params = resolvedParams || {};

  const category = params.category || 'all';
  const search = params.search || '';
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const pageSize = 9;

  const result = await getServicesPaginated({
    category,
    search,
    page,
    limit: pageSize,
  });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Aarnik Technology IT Services',
    description: 'Enterprise IT, Custom Web, Mobile App Development, and Digital Solutions',
    numberOfItems: result.services.length,
    itemListElement: result.services.map((item, index) => ({
      '@type': 'ListItem',
      position: (page - 1) * pageSize + index + 1,
      item: {
        '@type': 'Service',
        name: item.title,
        description: item.shortDescription,
        provider: {
          '@type': 'Organization',
          name: 'Aarnik Technology',
          url: getPublicBaseUrl(),
        },
        url: buildPublicUrl(`/services/${item.slug}`),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceListingClient
        initialServices={result.services}
        totalCount={result.total}
        initialPage={result.page}
        pageSize={result.pageSize}
        initialTotalPages={result.totalPages}
        initialCategory={category}
        initialSearch={search}
        categoryCounts={result.categoryCounts}
      />
    </>
  );
}
