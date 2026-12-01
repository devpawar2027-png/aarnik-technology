'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, MessageSquare, Sparkles, CheckCircle2 } from 'lucide-react';

interface TrainingHeroProps {
  onExploreCourses?: () => void;
  onTalkAdvisor?: () => void;
}

export default function TrainingHero({ onExploreCourses, onTalkAdvisor }: TrainingHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-[#0A1628] text-white">
      {/* Background Photography with Dark Controlled Contrast Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1920&q=80"
          alt="Aarnik Technology Professional IT Training"
          fill
          priority
          className="object-cover object-center opacity-30 mix-blend-luminosity scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060D1A] via-[#0A1628]/95 to-[#0A1628]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-700/20 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-300 mb-6">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-[#E31C25] font-bold text-base leading-none">&bull;</span>
          <span className="text-white font-semibold">Training</span>
        </div>

        <div className="max-w-3xl">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs sm:text-[13px] font-bold tracking-wider uppercase mb-5 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#E31C25]" />
            <span>PROFESSIONAL IT EDUCATION</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            Build Your IT Career with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
              Industry-Oriented
            </span>{' '}
            Professional Training
          </h1>

          {/* Supporting Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl font-normal">
            Learn in-demand technologies through practical training, expert mentorship, structured learning paths, and real-world development projects. Build the technical skills and confidence needed to prepare for your next career opportunity.
          </p>

          {/* Value Highlights Pill List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-9 text-xs sm:text-sm text-slate-200">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Practical &amp; Project-Based Learning</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Mentorship by Senior Architects</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Verified Industry Certificate</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Small Batches with Personal Attention</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Primary CTA */}
            <a
              href="#courses"
              onClick={(e) => {
                if (onExploreCourses) {
                  e.preventDefault();
                  onExploreCourses();
                }
              }}
              className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-900/30 border border-red-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 mr-2" />
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>

            {/* Secondary CTA */}
            <a
              href="#inquiry"
              onClick={(e) => {
                if (onTalkAdvisor) {
                  e.preventDefault();
                  onTalkAdvisor();
                }
              }}
              className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base border border-white/25 backdrop-blur-sm transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 mr-2 text-sky-400" />
              <span>Talk to a Training Advisor</span>
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave Divider */}
      <div className="w-full h-4 bg-gradient-to-b from-transparent to-slate-50 opacity-90" />
    </section>
  );
}

