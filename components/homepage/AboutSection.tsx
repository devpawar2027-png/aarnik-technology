'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Target,
  Zap,
  Award,
  Users2
} from 'lucide-react';
import { CompanyInfoData } from '@/lib/types';

interface AboutSectionProps {
  companyInfo?: CompanyInfoData;
}

export default function AboutSection({ companyInfo }: AboutSectionProps) {
  const techPillars = [
    'MERN Stack Development',
    'AI & Machine Learning Solutions',
    'Python & Django APIs',
    'Flutter Cross-Platform Mobile Apps',
    'PHP & Laravel Web Systems',
    'React 19 & Next.js Cloud Platforms',
  ];

  const valuePoints = [
    'Direct 1-on-1 collaboration with senior architects',
    'Zero-defect automated CI/CD and QA testing',
    'Transparent weekly sprint demos and progress reports',
    'Long-term post-deployment maintenance & SLA guarantees',
  ];

  return (
    <section className="py-20 lg:py-24 bg-white relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Visual with Experience Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[400px] sm:h-[460px] w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Aarnik Technology Engineering Team"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
            </div>

            {/* Float Experience Badge */}
            <div className="absolute -bottom-6 -right-3 sm:-right-6 bg-white p-5 rounded-2xl shadow-xl border border-blue-100 flex items-center space-x-4 max-w-xs">
              <div className="w-14 h-14 rounded-xl bg-[#EFF6FF] text-[#0B3D91] flex items-center justify-center font-black text-2xl shrink-0">
                {companyInfo?.yearsExperience || 8}+
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 leading-snug">
                  Years of Digital Craftsmanship
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Over {companyInfo?.projectsDelivered || 250}+ successful enterprise launches.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Story & Highlights */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Empowering Enterprises with{' '}
              <span className="text-[#0B3D91]">Transformative Digital Capabilities</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {companyInfo?.aboutDescription ||
                "Founded with a vision to deliver world-class digital innovation, Aarnik Technology has emerged as a trusted technology partner for startups, enterprises, and visionary brands across the globe. We combine strategic product thinking, cutting-edge software engineering, and customer-first agility to turn ambitious concepts into scalable, revenue-generating software."}
            </p>

            {/* Core Tech Chips */}
            <div className="space-y-2 pt-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                Core Technology Expertise:
              </span>
              <div className="flex flex-wrap gap-2">
                {techPillars.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-[#0B3D91] text-slate-700 text-xs font-semibold transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Value Propositions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {valuePoints.map((point, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-[#0B3D91] hover:bg-[#082965] rounded-xl shadow-md transition-all duration-200 cursor-pointer"
              >
                <span>Discover More About Us</span>
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

