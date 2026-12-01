import React from 'react';
import type { Metadata } from 'next';
import InternshipListingClient from '@/components/internship/InternshipListingClient';
import { getInternshipCategories, getInternships } from '@/lib/internship-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0; // Always serve fresh dynamic data upon update

export const metadata: Metadata = {
  title: 'Explore Internship Opportunities - Aarnik Technology',
  description:
    'Explore hands-on IT internships in Python, MERN Stack, React.js, Flutter, Django, Node.js, PHP, Java, and UI/UX Design at Aarnik Technology. Paid internships with live projects, certification, and PPO offers.',
  keywords: [
    'Aarnik Technology Internship',
    'IT Internship Ahmedabad',
    'React.js Internship',
    'Flutter Mobile Internship',
    'Python Django Internship',
    'MERN Stack Internship',
    'Summer Internship Gujarat',
    'Winter Internship',
    'Web Development Internship'
  ],
  alternates: {
    canonical: 'https://www.aarniktechnology.com/internship-list',
  },
  openGraph: {
    title: 'Explore Internship Opportunities - Aarnik Technology',
    description:
      'Launch your software career with live client projects, mentorship, and industry-recognized certificates at Aarnik Technology.',
    url: 'https://www.aarniktechnology.com/internship-list',
    siteName: 'Aarnik Technology',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Aarnik Technology Internship Programs',
      },
    ],
    type: 'website',
  },
};

interface InternshipListPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    category?: string;
    duration?: string;
    mode?: string;
    location?: string;
    type?: string;
  }>;
}

export default async function InternshipListPage({ searchParams }: InternshipListPageProps) {
  const resolvedParams = await searchParams;
  const params = resolvedParams || {};

  const page = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const limit = 16; // 16 cards per page (4 rows of 4) matching the 4-column layout reference

  const search = params.search && params.search !== 'all' ? params.search : undefined;
  const category = params.category && params.category !== 'all' ? params.category : undefined;
  const duration = params.duration && params.duration !== 'all' ? params.duration : undefined;
  const mode = params.mode && params.mode !== 'all' ? params.mode : undefined;
  const location = params.location && params.location !== 'all' ? params.location : undefined;
  const type = params.type && params.type !== 'all' ? params.type : undefined;

  const [categories, { internships, total }] = await Promise.all([
    getInternshipCategories(),
    getInternships({
      page,
      limit,
      search,
      category,
      duration,
      mode,
      location,
      type,
    }),
  ]);

  const totalPages = Math.ceil(total / limit) || 1;

  // Structured Data Schema for Educational / Job Training
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Aarnik Technology Internship Opportunities',
    description: 'Comprehensive IT and Software Engineering Internship Programs in Ahmedabad and Remote',
    numberOfItems: internships.length,
    itemListElement: internships.map((item, index) => ({
      '@type': 'ListItem',
      position: ((page - 1) * limit) + index + 1,
      item: {
        '@type': 'EducationalOccupationalProgram',
        name: item.title,
        description: item.shortDescription,
        provider: {
          '@type': 'Organization',
          name: 'Aarnik Technology',
          sameAs: 'https://www.aarniktechnology.com',
        },
        timeToComplete: item.duration,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'INR',
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InternshipListingClient
        initialCategories={categories}
        initialInternships={internships}
        totalCount={total}
        initialPage={page}
        pageSize={limit}
        initialTotalPages={totalPages}
        initialFilters={{
          search: params?.search || '',
          category: params?.category || 'all',
          duration: params?.duration || 'all',
          mode: params?.mode || 'all',
          location: params?.location || 'all',
          type: params?.type || 'all',
        }}
      />
    </>
  );
}
