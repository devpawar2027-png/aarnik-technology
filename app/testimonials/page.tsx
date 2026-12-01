import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Quote, Sparkles, ArrowRight, Home, ChevronRight, CheckCircle2 } from 'lucide-react';
import { getTestimonialsAdmin } from '@/lib/management-service-phase2';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Client Reviews & Testimonials - Aarnik Technology',
  description:
    'Read authentic testimonials from startup founders, enterprise directors, and product leaders who partner with Aarnik Technology for software engineering.',
  keywords: [
    'Aarnik Technology Testimonials',
    'Client Reviews IT Ahmedabad',
    'Customer Feedback Next.js Flutter',
  ],
};

export default async function TestimonialsPage() {
  const testimonials = await getTestimonialsAdmin().catch(() => []);
  const activeTestimonials = testimonials.filter((t) => t.status === 'Active');

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Header & Breadcrumbs */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">Testimonials</span>
          </nav>

          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 bg-amber-100 text-amber-900 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Verified Client Feedback</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#0B3D91] tracking-tight leading-tight">
              Client Success &amp; Testimonials
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Real feedback from enterprise leaders, founders, and CTOs who entrusted Aarnik Technology with their digital architectures.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Testimonials Grid */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTestimonials.map((item) => {
            const displayName = item.name || (item as any).clientName || 'Valued Client';
            return (
              <div
                key={item.id}
                className="group bg-white rounded-3xl p-8 border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-slate-200 group-hover:text-red-200 transition-colors" />
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed italic">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center space-x-3.5 mt-6">
                  {item.avatarUrl ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <Image
                        src={item.avatarUrl}
                        alt={displayName}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-[#0B3D91] font-bold flex items-center justify-center shrink-0 text-sm">
                      {displayName.charAt(0)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center space-x-1.5">
                      <h4 className="font-bold text-slate-900 text-sm truncate">{displayName}</h4>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    </div>
                    <p className="text-xs text-slate-500 truncate">
                      {item.designation}, {item.companyName}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Bottom CTA */}
      <section className="bg-gradient-to-r from-[#0B3D91] to-[#1E3A8A] py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Build Your Next Product With Aarnik?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
              Join hundreds of happy clients who achieved predictable timelines, clean code, and measurable business growth.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-bold shadow-lg transition-all shrink-0"
          >
            Schedule Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
