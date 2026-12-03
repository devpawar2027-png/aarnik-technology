import React from 'react';
import type { Metadata } from 'next';
import { getInternshipLandingData } from '@/lib/internship-landing-service';
import InternshipLandingClient from '@/components/internship/InternshipLandingClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getInternshipLandingData();
  return {
    title: data.banner.metaTitle || 'Internship In Ahmedabad - Aarnik Technology',
    description: data.banner.metaDescription || 'Launch your IT career with industry-recognized internship programs in Ahmedabad at Aarnik Technology. Work on live enterprise client projects under senior tech mentors.',
    keywords: data.banner.metaKeywords ? data.banner.metaKeywords.split(',').map((k) => k.trim()) : [
      'internship in ahmedabad',
      'it internship ahmedabad',
      'live project training ahmedabad',
      'react js internship',
      'flutter mobile app internship',
      'python django internship',
      'mern stack internship',
      'aarnik technology internship',
    ],
    alternates: {
      canonical: 'https://www.aarniktechnology.com/internship-in-ahmedabad',
    },
    openGraph: {
      title: data.banner.metaTitle || 'Internship In Ahmedabad - Aarnik Technology',
      description: data.banner.metaDescription || 'Launch your IT career with industry-recognized internship programs in Ahmedabad at Aarnik Technology.',
      url: 'https://www.aarniktechnology.com/internship-in-ahmedabad',
      siteName: 'Aarnik Technology',
      images: [
        {
          url: '/uploads/internships/banner-1796016821643-sf1uwq.jpg',
          width: 1200,
          height: 630,
          alt: 'Aarnik Technology Internship in Ahmedabad',
        },
      ],
      type: 'website',
    },
  };
}

export default async function InternshipLandingPage() {
  const data = await getInternshipLandingData();
  return <InternshipLandingClient data={data} />;
}
