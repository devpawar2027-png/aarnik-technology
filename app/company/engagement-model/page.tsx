import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  Handshake,
  Check,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Clock,
  DollarSign,
  Users,
  Target,
} from 'lucide-react';
import { getEngagementModelData } from '@/lib/company-pages-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getEngagementModelData();
  return {
    title: data.banner.metaTitle || 'Client Engagement Models - Aarnik Technology',
    description:
      data.banner.metaDescription ||
      'Explore flexible client engagement models: Fixed Cost Model, Hourly Based Model, Project Based Model, and Dedicated Resource Partnering at Aarnik Technology.',
    keywords: [
      'Aarnik Technology Engagement Models',
      'Fixed Price Software Development',
      'Hire Dedicated Developers Ahmedabad',
      'Hourly Tech Resources',
      'Agile Sprint Model',
    ],
  };
}

export default async function EngagementModelPage() {
  const data = await getEngagementModelData();
  const { banner, intro, models } = data;

  const getColorClasses = (scheme: string) => {
    switch (scheme?.toLowerCase()) {
      case 'red':
        return {
          badge: 'bg-red-50 text-[#DC2626]',
          border: 'border-red-200 hover:border-red-400',
          accent: 'text-[#DC2626]',
          button: 'bg-[#DC2626] hover:bg-[#b91c1c] text-white',
        };
      case 'purple':
        return {
          badge: 'bg-purple-50 text-purple-700',
          border: 'border-purple-200 hover:border-purple-400',
          accent: 'text-purple-700',
          button: 'bg-purple-700 hover:bg-purple-800 text-white',
        };
      case 'emerald':
        return {
          badge: 'bg-emerald-50 text-emerald-700',
          border: 'border-emerald-200 hover:border-emerald-400',
          accent: 'text-emerald-700',
          button: 'bg-emerald-700 hover:bg-emerald-800 text-white',
        };
      case 'blue':
      default:
        return {
          badge: 'bg-blue-50 text-[#0B3D91]',
          border: 'border-blue-200 hover:border-blue-400',
          accent: 'text-[#0B3D91]',
          button: 'bg-[#0B3D91] hover:bg-[#082965] text-white',
        };
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Page Header & Breadcrumbs */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>{banner.breadcrumbHome || 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">{banner.breadcrumbCurrent || 'Engagement Model'}</span>
          </nav>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#0B3D91] tracking-tight leading-tight">
              {banner.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              {banner.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Intro Section */}
      <section className="py-12 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#0B3D91] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{intro.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {intro.heading}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {intro.description}
          </p>
        </div>
      </section>

      {/* 3. The 4 Engagement Models */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {models
              .filter((m) => m.status === 'Active')
              .sort((a, b) => a.sequence - b.sequence)
              .map((model) => {
                const colors = getColorClasses(model.colorScheme);
                return (
                  <div
                    key={model.id}
                    className={`group relative bg-white rounded-3xl p-8 sm:p-9 border ${colors.border} shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden`}
                  >
                    {/* Model Number Watermark */}
                    <div className="absolute top-6 right-8 text-5xl sm:text-6xl font-black text-slate-100 group-hover:text-slate-200/80 transition-colors pointer-events-none select-none">
                      {model.modelNumber}
                    </div>

                    <div className="space-y-6 relative z-10">
                      <div className="space-y-2">
                        <span className={`inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full ${colors.badge}`}>
                          {model.badge}
                        </span>

                        <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                          {model.title}
                        </h3>

                        <p className={`text-xs sm:text-sm font-bold ${colors.accent}`}>
                          {model.tagline}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {model.description}
                      </p>

                      {/* Feature Bullet Points */}
                      <div className="space-y-2.5 pt-2 border-t border-slate-100">
                        <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                          Key Deliverables:
                        </span>
                        <ul className="space-y-2">
                          {model.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700">
                              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              <span className="leading-tight">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Best For Callout */}
                      <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 text-xs space-y-0.5">
                        <span className="font-bold text-slate-900">Recommended For: </span>
                        <span className="text-slate-600">{model.bestFor}</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-6 mt-6 border-t border-slate-100 relative z-10">
                      <Link
                        href={model.buttonUrl || '/contact'}
                        className={`w-full inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all ${colors.button}`}
                      >
                        <span>{model.buttonText || 'Get Free Estimate'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      {/* 4. Bottom Comparison Matrix */}
      <section className="py-14 bg-white border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl font-extrabold text-[#0B3D91]">
              Need Guidance Choosing the Right Model?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Our solutions architects assess your roadmap, tech stack, and deliverable urgency to recommend the most cost-effective structure.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-gradient-to-r from-[#0B3D91] to-[#1E3A8A] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">Request a Tailored Model Proposal</h3>
              <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
                Get an architect review within 24 hours with exact milestone costings, timeline projections, and resource profiles.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-bold shadow-lg transition-all shrink-0"
            >
              Consult an Architect
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
