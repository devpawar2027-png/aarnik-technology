import React from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { buildPublicUrl } from '@/lib/seo-slug';
import { resolveSlugRedirect } from '@/lib/slug-history';
import {
  Briefcase,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Building,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getJobOpeningBySlug } from '@/lib/db';
import JobApplicationForm from '@/components/forms/JobApplicationForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface CareerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const job = await getJobOpeningBySlug(slug);

  if (!job || !job.isActive) {
    return { title: 'Position Not Found - Aarnik Technology' };
  }

  return {
    title: `${job.title} - Careers at Aarnik Technology`,
    description: job.description,
    alternates: {
      canonical: buildPublicUrl(`/careers/${job.slug}`),
    },
  };
}

export default async function CareerDetailPage({ params }: CareerDetailPageProps) {
  const { slug } = await params;
  const job = await getJobOpeningBySlug(slug);

  if (!job) {
    const targetSlug = await resolveSlugRedirect('career', slug);
    if (targetSlug) {
      const targetJob = await getJobOpeningBySlug(targetSlug);
      if (targetJob && targetJob.isActive) {
        permanentRedirect(`/careers/${targetJob.slug}`);
      }
    }
    notFound();
  }

  if (!job.isActive) {
    notFound();
  }

  return (
    <div className="bg-white">
      {/* Corporate Career Hero Banner Matching Reference */}
      <section className="relative w-full py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
            alt="Career at Aarnik Technology"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#0B1E48]/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1528]/95 via-[#0B3D91]/90 to-[#0B1528]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            {job.title}
          </h1>

          {/* Breadcrumb: Home • Career • Title */}
          <div className="mt-3.5 flex flex-wrap items-center text-sm font-medium text-slate-200">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#EF4444] mx-2.5 font-bold text-base leading-none">
              &bull;
            </span>
            <Link href="/careers" className="hover:text-white transition-colors">
              Career
            </Link>
            <span className="text-[#EF4444] mx-2.5 font-bold text-base leading-none">
              &bull;
            </span>
            <span className="text-white font-semibold truncate max-w-xs sm:max-w-md">
              {job.title}
            </span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-white">
            <span className="bg-[#EF4444] px-3 py-1.5 rounded-md shadow-xs">
              {job.department}
            </span>
            <span className="bg-white/20 backdrop-blur-xs px-3 py-1.5 rounded-md border border-white/20">
              {job.type}
            </span>
            <span className="inline-flex items-center space-x-1.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#EF4444]" />
              <span>{job.location}</span>
            </span>
            <span className="inline-flex items-center space-x-1.5 text-slate-300">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>{job.experienceLevel}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content & Application Form */}
      <section className="py-16 sm:py-20" id="apply">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Job Description & Requirements */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900">About the Role</h2>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {job.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Key Responsibilities</h3>
                <div className="space-y-2.5">
                  {job.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-relaxed">{resp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900">Required Skills &amp; Qualifications</h3>
                <div className="space-y-2.5">
                  {job.requirements.map((req, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-relaxed">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              {job.benefits && job.benefits.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">What We Offer</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {job.benefits.map((b, i) => (
                      <div
                        key={i}
                        className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-800 flex items-center space-x-2"
                      >
                        <Sparkles className="w-4 h-4 text-purple-600 shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Application Form */}
            <div className="lg:col-span-5 sticky top-28">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
                <div>
                  <span className="text-[11px] font-bold text-[#EF4444] uppercase tracking-wider">
                    Ready to Apply?
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-1">
                    Submit Your Application
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    For {job.title} &bull; Ahmedabad, Gujarat
                  </p>
                </div>

                <JobApplicationForm jobId={job.id} jobTitle={job.title} />

                <div className="pt-4 border-t border-slate-100 flex items-center space-x-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Your submission is held in strict confidence.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
