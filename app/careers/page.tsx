import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase,
  Sparkles,
  Heart,
  TrendingUp,
  Award,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { getJobOpenings } from '@/lib/db';
import CareerListingClient from '@/components/careers/CareerListingClient';
import JobApplicationForm from '@/components/forms/JobApplicationForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Career & Current Openings - Aarnik Technology',
  description:
    'Explore engineering, design, and growth job openings at Aarnik Technology in Ahmedabad. Build high-concurrency web and mobile platforms with passionate developers.',
};

export default async function CareersPage() {
  const jobs = await getJobOpenings();

  return (
    <div className="bg-white">
      {/* ========================================================
          1. CAREER HERO BANNER (MATCHING SCREENSHOTS 1 AND 2)
          - Full-width banner immediately below the header
          - Professional corporate office/business background image
          - Dark blue overlay over the background image
          - White "Career" heading
          - Breadcrumb: Home • Career with small red separator dot
          - Text positioned toward the left side
      ======================================================== */}
      <section className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden">
        {/* Corporate Office Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80"
            alt="Aarnik Technology Corporate Career Hub"
            fill
            priority
            className="object-cover object-center"
          />
          {/* Deep Dark Blue Overlay matching Reference */}
          <div className="absolute inset-0 bg-[#0B1E48]/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1528]/95 via-[#0B3D91]/90 to-[#0B1528]/85" />
        </div>

        {/* Content Container Aligned to the Left */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          {/* White Career Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Career
          </h1>

          {/* Breadcrumb: Home • Career (Red Dot Separator) */}
          <div className="mt-3.5 flex items-center text-sm font-medium text-slate-200">
            <Link
              href="/"
              className="text-slate-200 hover:text-white transition-colors"
            >
              Home
            </Link>
            <span className="text-[#EF4444] mx-2.5 font-bold text-base leading-none">
              &bull;
            </span>
            <span className="text-white font-semibold">Career</span>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. CAREER / JOB LISTING SECTION (MATCHING SCREENSHOT 2)
          - Centered container below hero banner
          - 3 cards per row on desktop
          - Equal height cards with image, title, info, View Details, Apply Now
          - Dynamic database/API records
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-white" id="openings">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Introduction */}
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
              Current Vacancies
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Join Our Engineering &amp; Design Team ({jobs.length} Openings)
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              We are expanding our Ahmedabad tech campus. Find a position where your craft, creativity, and engineering rigor will make an immediate impact.
            </p>
          </div>

          {/* 3-Column Responsive Job Cards */}
          <CareerListingClient jobs={jobs} />
        </div>
      </section>

      {/* ========================================================
          3. WHY WORK AT AARNIK (CULTURE & PERKS SECTION)
      ======================================================== */}
      <section className="py-16 bg-slate-50 border-t border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#0B3D91] uppercase tracking-wider">
              Life At Aarnik Technology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Why Forward-Thinking Engineers Choose Us
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              We empower our developers and designers with autonomy, high-performance workstations, and accelerated mentorship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B3D91] mx-auto flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Modern Tech Stack</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Work hands-on with Next.js 15, Flutter, TypeScript, Tailwind CSS, Redis, and high-availability cloud APIs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-red-50 text-[#EF4444] mx-auto flex items-center justify-center">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Vibrant Work Culture</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Flexible hybrid schedules, zero bureaucratic friction, bi-monthly innovation hackathons, and company retreats.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Continuous Learning</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                100% reimbursement for cloud certifications (AWS, GCP), book stipends, and technical conference tickets.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-center space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 mx-auto flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">Competitive Benefits</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Top-tier compensation packages, performance bonuses, health coverage, and rapid milestone appraisals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. INLINE GENERAL APPLICATION FORM (#apply)
      ======================================================== */}
      <section className="py-20 bg-white" id="apply">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-[#EF4444] uppercase tracking-wider">
                Direct Submission
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Apply for an Engineering Position
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto">
                Don&apos;t see an exact match for your skills? Submit your resume anyway. We are always looking for exceptional software minds.
              </p>
            </div>

            <JobApplicationForm jobId={1} jobTitle="General Tech Application" />

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
              <span className="flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Confidential Data Privacy</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0B3D91]" />
                <span>Response within 48 Business Hours</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
