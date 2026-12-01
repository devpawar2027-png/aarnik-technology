import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ChevronRight, Home, ArrowLeft } from 'lucide-react';
import { getInternshipBySlug, getInternships } from '@/lib/internship-service';
import InternshipApplicationForm from '@/components/internship/InternshipApplicationForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ApplyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ApplyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const internship = await getInternshipBySlug(slug);

  if (!internship) {
    return { title: 'Apply for Internship - Aarnik Technology' };
  }

  return {
    title: `Apply: ${internship.title} - Aarnik Technology`,
    description: `Submit your application for the ${internship.title} at Aarnik Technology.`,
  };
}

export default async function InternshipApplyPage({ params }: ApplyPageProps) {
  const { slug } = await params;
  const internship = await getInternshipBySlug(slug);

  if (!internship) {
    notFound();
  }

  const { internships: allInternships } = await getInternships({ limit: 50 });

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-6">
          <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
            <Home className="w-3.5 h-3.5 mr-1" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/internship-list" className="hover:text-[#0B3D91] transition-colors">
            Internship Opportunities
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href={`/internship/${internship.slug}`} className="hover:text-[#0B3D91] transition-colors truncate max-w-xs">
            {internship.title}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#0B3D91] font-bold">Apply</span>
        </nav>

        {/* Back Link */}
        <div className="mb-6">
          <Link
            href={`/internship/${internship.slug}`}
            className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            <span>Back to Internship Details</span>
          </Link>
        </div>

        {/* Form Container Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          <div className="mb-8 pb-4 border-b border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">
              Candidate Enrollment
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
              Internship Application Form
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Complete the academic and skill details below to register your application directly in the Aarnik Technology recruitment portal.
            </p>
          </div>

          <InternshipApplicationForm
            internship={internship}
            allInternships={allInternships.map((i) => ({ id: i.id, title: i.title, slug: i.slug }))}
          />
        </div>
      </div>
    </div>
  );
}

