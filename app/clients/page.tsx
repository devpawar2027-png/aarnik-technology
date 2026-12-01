import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  ChevronRight,
  Globe,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Award,
  Users,
  Briefcase,
  TrendingUp,
} from 'lucide-react';
import { getClientsAdmin } from '@/lib/management-service-phase2';
import { getClientStats } from '@/lib/company-pages-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'Our Clients & Enterprise Partners - Aarnik Technology',
  description:
    'Discover leading startups, growing brands, and enterprises that trust Aarnik Technology for custom web development, mobile apps, and cloud architectures.',
  keywords: [
    'Aarnik Technology Clients',
    'Enterprise Software Clients Ahmedabad',
    'Mobile App Partners',
    'Web Development Portfolio',
  ],
};

export default async function ClientsPage() {
  const [clients, stats] = await Promise.all([
    getClientsAdmin().catch(() => []),
    getClientStats().catch(() => ({
      totalClients: '100+',
      projectsDelivered: '250+',
      clientRetention: '99%',
      globalReach: 'Global Reach',
    })),
  ]);

  const activeClients = clients
    .filter((c) => c.status === 'Active')
    .sort((a, b) => (a.sequence || 0) - (b.sequence || 0));

  const statsList = [
    { label: 'Valued Clients', value: stats.totalClients || '100+', icon: Users, color: 'text-[#0B3D91]', bg: 'bg-blue-50' },
    { label: 'Projects Delivered', value: stats.projectsDelivered || '250+', icon: Briefcase, color: 'text-[#DC2626]', bg: 'bg-red-50' },
    { label: 'Client Retention Rate', value: stats.clientRetention || '99%', icon: TrendingUp, color: 'text-emerald-700', bg: 'bg-emerald-50' },
    { label: 'Geographic Presence', value: stats.globalReach || 'Global Reach', icon: Globe, color: 'text-purple-700', bg: 'bg-purple-50' },
  ];

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Header & Breadcrumb */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">Our Clients</span>
          </nav>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#0B3D91] tracking-tight leading-tight">
              Our Clients
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              We are privileged to engineer web, mobile, and enterprise digital solutions for 100+ high-growth companies across diverse sectors.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Key Metrics Cards */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsList.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-center space-x-4"
              >
                <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. 20 Clients Grid */}
      <section className="py-10 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#DC2626]">Partners in Growth</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3D91] tracking-tight mt-1">
              Trusted by 100+ Businesses Worldwide
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Showing {activeClients.length} Featured Partners
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {activeClients.map((client) => (
            <div
              key={client.id}
              className="group bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 p-5 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between items-center text-center space-y-3"
            >
              {/* Logo / Thumbnail */}
              <div className="relative w-20 h-20 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden group-hover:bg-blue-50/50 transition-colors">
                {client.imageUrl ? (
                  <Image
                    src={client.imageUrl}
                    alt={client.name}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <Building2 className="w-8 h-8 text-slate-400 group-hover:text-[#0B3D91] transition-colors" />
                )}
              </div>

              {/* Name & Industry */}
              <div className="space-y-1 w-full">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors truncate">
                  {client.name}
                </h3>
                <span className="inline-block text-[11px] font-semibold text-slate-500 truncate w-full">
                  {client.industry || 'Technology'}
                </span>
              </div>

              {/* Website Link if present */}
              {client.websiteUrl ? (
                <a
                  href={client.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[11px] font-bold text-[#DC2626] hover:text-[#b91c1c] transition-colors pt-1"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              ) : (
                <span className="text-[11px] font-semibold text-slate-400 pt-1">
                  Verified Client
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom CTA */}
      <section className="bg-gradient-to-r from-[#0B3D91] to-[#1E3A8A] py-14 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Join Our Global Network of Satisfied Partners
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 max-w-xl">
              From fast-moving early stage products to established enterprises, we deliver code you can trust.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs sm:text-sm font-bold shadow-lg transition-all shrink-0"
          >
            Start Your Project With Us
          </Link>
        </div>
      </section>
    </div>
  );
}
