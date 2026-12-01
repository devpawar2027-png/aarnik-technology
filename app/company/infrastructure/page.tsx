import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  ChevronRight,
  Server,
  Lock,
  Wifi,
  MonitorCheck,
  HardDrive,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Camera,
  Layers,
} from 'lucide-react';
import { getInfrastructureData } from '@/lib/company-pages-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const data = await getInfrastructureData();
  return {
    title: data.banner.metaTitle || 'Our Infrastructure & Tech Labs - Aarnik Technology',
    description:
      data.banner.metaDescription ||
      'Explore Aarnik Technology’s modern development infrastructure, CCTV security, redundant internet leased lines, and automated cloud backup protocols.',
    keywords: [
      'Aarnik Technology Infrastructure',
      'IT Lab Ahmedabad',
      'Software Development Facility',
      'CCTV Secured Coding Lab',
      'High-Speed Leased Line',
    ],
  };
}

export default async function InfrastructurePage() {
  const data = await getInfrastructureData();
  const { banner, intro, facilities, gallery } = data;

  const getFacilityIcon = (iconName: string) => {
    switch (iconName?.toLowerCase()) {
      case 'cctv':
      case 'camera':
      case 'lock':
      case 'shield':
        return ShieldCheck;
      case 'wifi':
      case 'internet':
        return Wifi;
      case 'chat':
      case 'messagesquare':
      case 'message':
        return MessageSquare;
      case 'clock':
      case 'time':
        return MonitorCheck;
      case 'database':
      case 'harddrive':
      case 'backup':
        return HardDrive;
      case 'server':
      case 'code':
      default:
        return Server;
    }
  };

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Page Header & Breadcrumb */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>{banner.breadcrumbHome || 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">{banner.breadcrumbCurrent || 'Infrastructure'}</span>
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

      {/* 2. Intro & Highlights Section */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 text-[#0B3D91] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{intro.badge}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                {intro.heading}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {intro.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {intro.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#DC2626] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-100 group">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80"
                  alt="Aarnik Technology Infrastructure Lab"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-400">Engineering Headquarters</span>
                    <h3 className="text-base font-bold">Navrangpura Tech Center, Ahmedabad</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Facilities Grid (6 Facilities) */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">Enterprise Capabilities</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B3D91] tracking-tight">
              6 Core Infrastructure Facilities
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every system, camera, server, and leased line is engineered to provide uncompromising client privacy, uptime, and agile delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities
              .filter((f) => f.status === 'Active')
              .sort((a, b) => a.sequence - b.sequence)
              .map((fac, idx) => {
                const IconComponent = getFacilityIcon(fac.icon);
                return (
                  <div
                    key={fac.id}
                    className="group bg-white rounded-2xl p-7 border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white transition-all flex items-center justify-center shadow-xs">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-2xl font-black text-slate-200 group-hover:text-red-100 transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                        {fac.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {fac.description}
                      </p>
                    </div>

                    <div className="pt-6 mt-6 border-t border-slate-100 flex items-center space-x-2 text-xs font-bold text-[#DC2626]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                      <span>24/7 Verified Protocol</span>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>

      {/* 4. Workplace & Tech Labs Photo Gallery */}
      {gallery && gallery.length > 0 && (
        <section className="py-14 lg:py-20 bg-white border-t border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">Visual Tour</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight mt-1">
                  Inside Our Development Facility
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-xl">
                  Take a look at our collaborative development floor, server racks, client briefing suites, and student incubation labs.
                </p>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:text-[#DC2626] transition-colors"
              >
                <span>View Full Photo Gallery</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {gallery.map((img) => (
                <div
                  key={img.id}
                  className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all border border-slate-200/80 bg-slate-100"
                >
                  <Image
                    src={img.imageUrl}
                    alt={img.altText || img.title || 'Aarnik Technology Facility'}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <span className="text-xs font-bold text-white truncate">{img.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Bottom Consultation CTA */}
      <section className="bg-gradient-to-r from-[#0B3D91] to-[#1E3A8A] py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to Discuss Your Software Architecture?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
              Schedule a technical consultation or an in-person campus visit at our Navrangpura engineering center.
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all"
            >
              Schedule Campus Visit
            </Link>
            <Link
              href="/engagement-model"
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/30 hover:bg-white/10 text-white text-xs font-bold transition-all"
            >
              Explore Engagement Models
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
