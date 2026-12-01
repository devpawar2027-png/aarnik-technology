'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Users2,
  Code2,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  HeartHandshake,
  Compass,
  Zap,
  Target,
  Award
} from 'lucide-react';

export default function WhyChooseUsSection() {
  const [activeTab, setActiveTab] = useState<'who' | 'what' | 'why' | 'time'>('who');

  const tabContents = {
    who: {
      heading: 'Senior Engineers & Visionary Digital Craftsmen',
      description:
        'Aarnik Technology is an Ahmedabad-headquartered software consultancy founded on the belief that software craftsmanship, engineering transparency, and customer obsession are the keys to lasting digital success. We act as an organic extension of your product and technical leadership.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Dedicated senior technical leads assigned to every project',
        '8+ years of proven commercial software delivery experience',
        'Strict adherence to clean code, microservices, and modern design systems',
        'Culture of continuous learning, peer code reviews, and mentorship',
      ],
      advantage: 'Direct access to architects without bureaucratic middlemen.',
      ctaText: 'Meet Our Leadership',
      ctaHref: '/about',
    },
    what: {
      heading: 'Full-Cycle Web, Mobile, Custom Software & AI Engineering',
      description:
        'We take digital products from napkin sketches to scaled multi-tenant production systems. Whether you need an MVP launched in 8 weeks, an enterprise ERP re-architected, or a cross-platform Flutter application with real-time syncing, we execute with precision.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'High-performance Next.js 15, React, Node.js, and Laravel backends',
        'Native and hybrid mobile apps published to Google Play & App Store',
        'Enterprise relational databases (MySQL, PostgreSQL) & NoSQL schemas',
        'Proactive 24/7 maintenance retainers and guaranteed uptime SLAs',
      ],
      advantage: 'Turnkey technical capabilities under one accountable roof.',
      ctaText: 'Explore All Services',
      ctaHref: '/services',
    },
    why: {
      heading: '100% Transparency, Zero Code Hygiene Compromises',
      description:
        'We distinguish ourselves through relentless engineering rigor and ethical project governance. You receive daily commits to your Git repositories, weekly live staging demos, and detailed burn-down charts so you are always in complete command of your investment.',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Automated CI/CD pipelines with comprehensive unit and regression testing',
        'No hidden costs, no hostage source code—you own 100% of the IP',
        'Strict ISO-aligned data privacy and confidentiality agreements (NDAs)',
        'Pre-placement qualified talent pipeline through our internship institute',
      ],
      advantage: 'Risk-free delivery backed by milestone acceptance criteria.',
      ctaText: 'Request a Free Quote',
      ctaHref: '/get-a-quote',
    },
    time: {
      heading: 'Accelerated Time-to-Market With Reusable Modular Engines',
      description:
        'Time kills digital products. By utilizing our proprietary pre-built authentication, billing, dashboard, and API scaffolding modules, we shave 4 to 8 weeks off typical engineering timelines without cutting a single corner on custom business logic.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
      bullets: [
        'Battle-tested boilerplates for rapid SaaS and multi-tenant setup',
        'Standardized component libraries adhering to WCAG accessibility guidelines',
        'Experienced agile scrum masters ensuring on-time sprint completions',
        'Flexible engagement models: Fixed Scope, Dedicated Squad, or Time & Material',
      ],
      advantage: 'Ship your MVP to revenue-generating customers twice as fast.',
      ctaText: 'Start Your Project',
      ctaHref: '/contact',
    },
  };

  const tabs = [
    { id: 'who', label: 'Who We Are', icon: Users2 },
    { id: 'what', label: 'What We Do', icon: Code2 },
    { id: 'why', label: 'Why Choose Us', icon: ShieldCheck },
    { id: 'time', label: 'Save Time With Us', icon: Clock },
  ];

  const current = tabContents[activeTab];

  return (
    <section className="py-20 lg:py-24 bg-white relative overflow-hidden" id="why-choose-us">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Aarnik Difference</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Forward-Thinking Brands <span className="text-[#0B3D91]">Choose Us</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Click through our operational tenets to see how we de-risk your software engineering and ensure maximum return on investment.
          </p>
        </div>

        {/* Interactive Tab Headers */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`inline-flex items-center space-x-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B3D91] text-white shadow-lg shadow-blue-900/20 scale-[1.02]'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#0B3D91]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display Area */}
        <div className="bg-slate-50/80 rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-sm animate-in fade-in duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-white px-3 py-1 rounded-full border border-blue-100 text-xs font-bold text-[#0B3D91]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>{current.advantage}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                {current.heading}
              </h3>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {current.description}
              </p>

              {/* Bullet Points */}
              <div className="space-y-3 pt-2">
                {current.bullets.map((b, i) => (
                  <div key={i} className="flex items-start space-x-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#0B3D91] hover:bg-[#082965] rounded-xl shadow-md transition-all cursor-pointer"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-72 sm:h-80 md:h-96 w-full rounded-2xl overflow-hidden shadow-xl border border-white">
                <Image
                  src={current.image}
                  alt={current.heading}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-xl shadow-md flex items-center justify-between text-xs font-bold text-slate-900">
                  <span>Verified Aarnik Standards</span>
                  <Award className="w-4 h-4 text-[#EF4444]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
