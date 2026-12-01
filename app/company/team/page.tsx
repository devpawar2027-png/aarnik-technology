import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  Users,
  Sparkles,
  Award,
  ArrowRight,
  Github,
  Linkedin,
  Twitter,
  User,
  Briefcase,
} from 'lucide-react';
import { getTeamData } from '@/lib/company-pages-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getTeamData();
  return {
    title: data.banner.metaTitle || 'Our Team & Leadership - Aarnik Technology',
    description:
      data.banner.metaDescription ||
      'Meet the skilled software engineers, full-stack architects, mobile specialists, and technology leaders at Aarnik Technology in Ahmedabad.',
    keywords: [
      'Aarnik Technology Team',
      'Software Engineers Ahmedabad',
      'Tech Leadership Gujarat',
      'Full Stack Developers',
    ],
  };
}

export default async function TeamPage() {
  const data = await getTeamData();
  const { banner, intro, members } = data;

  const activeMembers = members
    .filter((m) => m.status === 'Active')
    .sort((a, b) => a.sequence - b.sequence);

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Header & Breadcrumb */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>{banner.breadcrumbHome || 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">{banner.breadcrumbCurrent || 'Our Team'}</span>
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

      {/* 3. Team Members Grid */}
      <section className="py-14 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
          {activeMembers.map((member) => (
            <div
              key={member.id}
              className="group bg-white rounded-3xl border border-slate-200/90 hover:border-slate-300 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Photo Container */}
                <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                  {member.avatarUrl ? (
                    <Image
                      src={member.avatarUrl}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100">
                      <User className="w-16 h-16" />
                    </div>
                  )}

                  {member.experienceYears && (
                    <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm shadow-xs text-[10px] font-bold text-slate-800">
                      {member.experienceYears}+ Yrs Exp
                    </div>
                  )}
                </div>

                {/* Profile Details */}
                <div className="p-5 space-y-2">
                  <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0B3D91]">
                    {member.department}
                  </span>

                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                    {member.name}
                  </h3>

                  <p className="text-xs font-bold text-[#DC2626]">
                    {member.designation}
                  </p>

                  {member.bio && (
                    <p className="text-xs text-slate-500 leading-relaxed pt-1 line-clamp-3">
                      {member.bio}
                    </p>
                  )}
                </div>
              </div>

              {/* Social Link Row */}
              <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Connect
                </span>

                <div className="flex items-center space-x-2">
                  {member.linkedInUrl && (
                    <a
                      href={member.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-[#0077B5] hover:text-white transition-colors flex items-center justify-center"
                      aria-label="LinkedIn Profile"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white transition-colors flex items-center justify-center"
                      aria-label="GitHub Profile"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {member.twitterUrl && (
                    <a
                      href={member.twitterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-[#1DA1F2] hover:text-white transition-colors flex items-center justify-center"
                      aria-label="Twitter Profile"
                    >
                      <Twitter className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom Recruitment Banner */}
      <section className="bg-gradient-to-r from-[#0B3D91] to-[#1E3A8A] py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Want to Join Our Engineering Culture?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
              We are constantly hiring passionate engineers, UI designers, and student interns who love solving challenging problems.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <Link
              href="/career"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-bold shadow-lg transition-all"
            >
              Explore Open Careers
            </Link>
            <Link
              href="/internship-list"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white text-xs sm:text-sm font-bold transition-all"
            >
              Internship Programs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
