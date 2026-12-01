'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Code2,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Globe,
  Database
} from 'lucide-react';
import { HomepageContentData, CompanyInfoData } from '@/lib/types';

interface HeroSectionProps {
  content?: HomepageContentData;
  companyInfo?: CompanyInfoData;
}

export default function HeroSection({ content, companyInfo }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-white to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Decorative Brand Accent Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-red-100/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-white px-3.5 py-1.5 rounded-full border border-blue-200 shadow-sm text-xs font-semibold text-[#0B3D91]">
              <span className="flex h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span>{content?.heroBadge || "Trusted Technology & Software Engineering Partner"}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Building{' '}
              <span className="text-[#0B3D91] relative inline-block">
                Digital Solutions
                <svg
                  className="absolute left-0 -bottom-2 w-full h-2 text-[#EF4444]"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>{' '}
              That Move Businesses Forward
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              {content?.heroSubheading ||
                "Aarnik Technology delivers innovative web, mobile and software solutions that help businesses grow, transform and succeed in the digital world."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href={content?.heroCtaLink || "/contact"}
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl shadow-lg shadow-red-500/20 hover:shadow-red-500/30 transition-all duration-200 group"
              >
                <span>{content?.heroCtaText || "Let's Talk"}</span>
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href={content?.heroSecondaryCtaLink || "/portfolio"}
                className="inline-flex items-center justify-center px-7 py-3.5 text-base font-semibold text-[#0B3D91] bg-white hover:bg-[#EFF6FF] border-2 border-[#0B3D91] rounded-xl transition-all duration-200"
              >
                <span>{content?.heroSecondaryCtaText || "Explore Our Work"}</span>
              </Link>
            </div>

            {/* Key Trust Highlights */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  {companyInfo?.projectsDelivered || 250}+ Projects Delivered
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-[#0B3D91] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  {companyInfo?.happyClients || 180}+ Happy Clients
                </span>
              </div>
              <div className="flex items-center space-x-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  {companyInfo?.yearsExperience || 8}+ Years In Tech
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Technology Illustration & Floating Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Central Tech Showcase Card */}
              <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                {/* Window Frame Bar */}
                <div className="bg-slate-900 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                  <div className="text-xs text-slate-400 font-mono">aarnik-engineering.tsx</div>
                  <div className="text-xs text-[#2563EB] font-mono">v3.0.0</div>
                </div>

                {/* Dashboard Mockup Body */}
                <div className="p-6 bg-slate-900 text-slate-200 font-mono text-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                    <span className="text-emerald-400 flex items-center">
                      <Zap className="w-3.5 h-3.5 mr-1" /> SYSTEM STATUS: OPERATIONAL
                    </span>
                    <span className="text-slate-400">Ahmedabad, IN</span>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[#EF4444] font-semibold">// Mission-Critical Development</div>
                    <div className="text-slate-300">
                      <span className="text-[#2563EB]">const</span>{' '}
                      <span className="text-amber-300">architectSolution</span> = () =&gt; &#123;
                    </div>
                    <div className="pl-4 text-slate-400">
                      return &#123; stack: [&quot;Next.js&quot;, &quot;MySQL&quot;, &quot;Flutter&quot;],
                    </div>
                    <div className="pl-4 text-emerald-400">
                      uptime: &quot;99.9% Guaranteed SLA&quot;,
                    </div>
                    <div className="pl-4 text-[#EF4444]">
                      delivery: &quot;On-Time Precision&quot; &#125;;
                    </div>
                    <div className="text-slate-300">&#125;;</div>
                  </div>

                  {/* Micro Visual Stats Inside Terminal */}
                  <div className="pt-2 grid grid-cols-3 gap-2 text-center">
                    <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
                      <div className="text-sm font-bold text-white">99.8%</div>
                      <div className="text-[10px] text-slate-400">Satisfaction</div>
                    </div>
                    <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
                      <div className="text-sm font-bold text-[#EF4444]">24/7</div>
                      <div className="text-[10px] text-slate-400">Support</div>
                    </div>
                    <div className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700">
                      <div className="text-sm font-bold text-[#2563EB]">8+ Yrs</div>
                      <div className="text-[10px] text-slate-400">Experience</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1 - Top Right */}
              <div className="absolute -top-6 -right-4 sm:-right-6 bg-white p-3.5 rounded-xl shadow-xl border border-blue-100 flex items-center space-x-3 transition-transform hover:scale-105">
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#0B3D91] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-[#0B3D91]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Enterprise Grade</div>
                  <div className="text-[11px] text-slate-500">Security & Scalability</div>
                </div>
              </div>

              {/* Floating Badge 2 - Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-white p-3.5 rounded-xl shadow-xl border border-red-100 flex items-center space-x-3 transition-transform hover:scale-105">
                <div className="w-10 h-10 rounded-lg bg-[#FEE2E2] text-[#EF4444] flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-[#EF4444]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900">Custom Engineering</div>
                  <div className="text-[11px] text-slate-500">Zero Generic Templates</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

