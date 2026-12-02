import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  CheckCircle2,
  ChevronRight,
  Home,
  ArrowRight,
  Sparkles,
  Phone,
  Mail,
  ShieldCheck,
  Code,
  Users,
  Clock,
  MessageSquare,
  Globe,
  Server,
  Layers,
  Cpu,
  Code2,
  Smartphone,
  Search,
  Palette,
  Rocket,
  ShoppingBag,
  HeartPulse,
  Truck,
  Factory,
  UtensilsCrossed,
  GraduationCap,
  Briefcase,
  ExternalLink,
} from 'lucide-react';
import { getAboutPageData, AboutPageCompleteData } from '@/lib/about-service';
import AboutCountersClient from '@/components/about/AboutCountersClient';

// Dynamic SEO metadata generated from database/admin settings
export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getAboutPageData();
    return {
      title:
        data.banner.metaTitle ||
        'About Us - Aarnik Technology | Leading Software Engineering Company',
      description:
        data.banner.metaDescription ||
        'Learn about Aarnik Technology, our engineering values, vision, leadership, and our commitment to building transformative digital products for global businesses.',
      keywords:
        data.banner.metaKeywords ||
        'about aarnik technology, it company ahmedabad, software engineering, nextjs, react, flutter, enterprise solutions',
      authors: [{ name: data.banner.metaAuthor || 'Aarnik Technology' }],
      openGraph: {
        title: data.banner.metaTitle || 'About Us - Aarnik Technology',
        description: data.banner.metaDescription,
        images: [data.banner.bannerImage || '/images/about/about-banner.svg'],
      },
    };
  } catch (e) {
    return {
      title: 'About Us - Aarnik Technology | Leading Software Engineering Company',
      description:
        'Aarnik Technology is a premier software engineering firm delivering full-cycle web and mobile solutions.',
    };
  }
}

// Map Lucide icons for What We Do items
const SERVICE_ICON_MAP: Record<string, React.ElementType> = {
  globe: Globe,
  server: Server,
  layers: Layers,
  cpu: Cpu,
  code2: Code2,
  smartphone: Smartphone,
  code: Code,
};

// Map Lucide icons for Why Choose Us items
const WHY_US_ICON_MAP: Record<string, React.ElementType> = {
  code: Code,
  shieldcheck: ShieldCheck,
  messagesquare: MessageSquare,
  checkcircle2: CheckCircle2,
  users: Users,
  sparkles: Sparkles,
  clock: Clock,
};

// Map Process step icons
const PROCESS_ICON_MAP: Record<string, React.ElementType> = {
  search: Search,
  palette: Palette,
  code2: Code2,
  rocket: Rocket,
};

// Map Industry icons
const INDUSTRY_ICONS = [
  ShoppingBag,
  HeartPulse,
  Truck,
  Factory,
  UtensilsCrossed,
  GraduationCap,
];

export default async function AboutPage() {
  const data: AboutPageCompleteData = await getAboutPageData();

  const phone = data.projectSettings?.contactNumber || '+91 95862 48516';
  const mail = data.projectSettings?.mailId || 'info@aarniktechnology.com';

  return (
    <div className="bg-white text-slate-800 antialiased selection:bg-[#0B3D91] selection:text-white">
      {/* ========================================================= */}
      {/* SECTION 1: HERO BANNER & BREADCRUMB                       */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B3D91] via-[#082b66] to-[#041635] text-white py-16 sm:py-20 lg:py-24">
        {/* Background Graphic / Vector Pattern */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          {data.banner.bannerImage && (
            <Image
              src={data.banner.bannerImage}
              alt="About Us Banner Pattern"
              fill
              className="object-cover"
              priority
            />
          )}
        </div>

        {/* Ambient Glows */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb Bar */}
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 border border-white/15 text-blue-100"
          >
            <Link
              href="/"
              className="inline-flex items-center space-x-1 hover:text-white transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-blue-200" />
              <span>{data.banner.breadcrumbHome || 'Home'}</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-blue-300/70" />
            <span className="text-white font-semibold">
              {data.banner.breadcrumbCurrent || 'About Us'}
            </span>
          </nav>

          {/* Banner Title & Subtitle */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {data.banner.title || 'About Us'}
          </h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl text-blue-100 max-w-3xl mx-auto font-normal leading-relaxed">
            {data.banner.subtitle ||
              'Architecting High-Performance Digital Solutions with Engineering Craftsmanship & Integrity.'}
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: COMPANY INTRODUCTION                           */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Visual with Floating Experience Badge */}
            <div className="lg:col-span-6 relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 bg-slate-50 group">
                <Image
                  src={data.introduction.image || '/images/about/about-intro-illustration.svg'}
                  alt="Aarnik Technology Corporate Introduction"
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Floating Experience Badge */}
              <div className="absolute -bottom-6 -right-3 sm:-bottom-8 sm:-right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-blue-100 flex items-center space-x-4 z-10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#0B3D91] to-[#1e58b8] text-white flex items-center justify-center font-black text-xl sm:text-2xl shadow-md shrink-0">
                  {data.introduction.yearsExperience}+
                </div>
                <div>
                  <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                    {data.introduction.experienceBadgeTitle || 'Years in Industry'}
                  </div>
                  <div className="text-xs text-slate-500 font-medium">
                    {data.introduction.experienceBadgeLocation || 'Ahmedabad, Gujarat'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-6 space-y-6 pt-6 lg:pt-0">
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
                <Sparkles className="w-3.5 h-3.5 text-[#0B3D91]" />
                <span>{data.introduction.badge || 'Who We Are'}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                {data.introduction.heading || 'Innovative IT Helping Service All Over the World'}
              </h2>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {data.introduction.description}
              </p>

              {/* Checkpoints */}
              {data.introduction.checkpoints && data.introduction.checkpoints.length > 0 && (
                <div className="space-y-3.5 pt-2">
                  {data.introduction.checkpoints.map((cp, idx) => (
                    <div key={idx} className="flex items-start space-x-3.5">
                      <div className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-200">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base text-slate-700 font-medium leading-snug">
                        {cp}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: COMPANY PROFILE                                */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-4 mb-10 sm:mb-12">
            <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-red-100">
              <span>{data.profile.label || 'Company Profile'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {data.profile.heading ||
                'We Are Committed to Delivering Measurable Digital Value & Lasting Technical Excellence'}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200 max-w-5xl mx-auto space-y-6">
            {data.profile.paragraphs && data.profile.paragraphs.length > 0 ? (
              data.profile.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-slate-700 text-base sm:text-lg leading-relaxed font-normal"
                >
                  {p}
                </p>
              ))
            ) : (
              <div
                className="prose prose-slate max-w-none text-slate-700 text-base sm:text-lg leading-relaxed"
                dangerouslySetInnerHTML={{ __html: data.profile.contentHtml }}
              />
            )}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: ANIMATED COMPANY COUNTERS                      */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-18 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutCountersClient counters={data.counters} />
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: PORTFOLIO & QUOTE CTA BUTTONS                  */}
      {/* ========================================================= */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-blue-50/50 via-white to-red-50/50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Link
              href={data.ctaButtons?.portfolioButton?.link || '/portfolio'}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-[#0B3D91] hover:bg-[#082b66] text-white font-bold text-base shadow-lg shadow-blue-900/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>{data.ctaButtons?.portfolioButton?.text || 'Explore Portfolio'}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href={data.ctaButtons?.quoteButton?.link || '/contact'}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-900 font-bold text-base border-2 border-slate-300 hover:border-[#EF4444] hover:text-[#EF4444] shadow-sm hover:shadow-md transition-all duration-300"
            >
              <span>{data.ctaButtons?.quoteButton?.text || 'Request a Quote'}</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: WHAT WE DO (WEB & MOBILE APP SOLUTIONS)       */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Illustration */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-50 p-6 flex items-center justify-center group">
                <Image
                  src={data.whatWeDo.image || '/images/about/what-we-do-illustration.svg'}
                  alt="What We Do - Web & Mobile Development Solutions"
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right Services Grid */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
              <div>
                <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100 mb-3">
                  <span>{data.whatWeDo.label || 'What We Do'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {data.whatWeDo.heading ||
                    'Comprehensive Web & Mobile Application Development Solutions'}
                </h2>
                <p className="mt-3 text-slate-600 text-base leading-relaxed">
                  {data.whatWeDo.subtitle}
                </p>
              </div>

              {/* 6 Services Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {data.whatWeDo.services.map((service) => {
                  const cleanKey = (service.icon || '').toLowerCase();
                  const IconComp = SERVICE_ICON_MAP[cleanKey] || Code2;

                  return (
                    <div
                      key={service.id}
                      className="p-5 rounded-2xl border border-slate-200 bg-white hover:border-[#0B3D91] hover:shadow-lg transition-all duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center mb-3 transition-colors duration-300">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: WHY CHOOSE US (7 NUMBERED PILLARS)             */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-red-100">
              <span>{data.whyChooseUs.label || 'Why Choose Us'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {data.whyChooseUs.heading ||
                'We Achieved People’s Trust by Our Great Service & Engineering Precision'}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {data.whyChooseUs.subtitle}
            </p>
          </div>

          {/* 7 Points Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.whyChooseUs.items.map((item, idx) => {
              const cleanKey = (item.icon || '').toLowerCase();
              const IconComp = WHY_US_ICON_MAP[cleanKey] || ShieldCheck;
              const isAccent = idx === 0 || idx === 3;

              return (
                <div
                  key={item.id || idx}
                  className={`relative p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden group ${
                    idx === data.whyChooseUs.items.length - 1
                      ? 'sm:col-span-2 lg:col-span-1'
                      : ''
                  }`}
                >
                  {/* Large Numeric Watermark */}
                  <div className="absolute top-3 right-4 text-4xl sm:text-5xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none select-none">
                    {item.number}
                  </div>

                  <div>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                        isAccent
                          ? 'bg-red-50 text-[#EF4444] group-hover:bg-[#EF4444] group-hover:text-white'
                          : 'bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white'
                      }`}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 8: OUR PRINCIPLES (VISION, MISSION, VALUES)       */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
              <span>{data.principles.label || 'Our Foundation'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {data.principles.heading || 'Our Guiding Principles & Organizational Values'}
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {data.principles.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 1. Vision */}
            <div className="rounded-3xl p-8 bg-gradient-to-b from-blue-50/50 to-white border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-white p-3 border border-blue-100/80">
                  <Image
                    src={data.principles.vision.image || '/images/about/vision-illustration.svg'}
                    alt="Our Vision"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B3D91] bg-blue-100/70 px-3 py-1 rounded-full">
                    {data.principles.vision.badge || 'Future-Focused'}
                  </span>
                  <span className="text-xl font-black text-blue-300">
                    {data.principles.vision.number || '01'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {data.principles.vision.heading || 'Our Vision'}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {data.principles.vision.description}
                </p>
              </div>
            </div>

            {/* 2. Mission */}
            <div className="rounded-3xl p-8 bg-gradient-to-b from-red-50/40 to-white border border-red-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-white p-3 border border-red-100/80">
                  <Image
                    src={data.principles.mission.image || '/images/about/mission-illustration.svg'}
                    alt="Our Mission"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444] bg-red-100/70 px-3 py-1 rounded-full">
                    {data.principles.mission.badge || 'Purpose-Driven'}
                  </span>
                  <span className="text-xl font-black text-red-300">
                    {data.principles.mission.number || '02'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {data.principles.mission.heading || 'Our Mission'}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {data.principles.mission.description}
                </p>
              </div>
            </div>

            {/* 3. Values */}
            <div className="rounded-3xl p-8 bg-gradient-to-b from-emerald-50/40 to-white border border-emerald-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group">
              <div>
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6 bg-white p-3 border border-emerald-100/80">
                  <Image
                    src={data.principles.values.image || '/images/about/values-illustration.svg'}
                    alt="Our Values"
                    fill
                    className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full">
                    {data.principles.values.badge || 'Integrity & Trust'}
                  </span>
                  <span className="text-xl font-black text-emerald-300">
                    {data.principles.values.number || '03'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {data.principles.values.heading || 'Our Values'}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {data.principles.values.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 9: 4-STAGE DEVELOPMENT PROCESS                    */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Ambient accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-18">
            <div className="inline-flex items-center space-x-2 bg-white/10 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/10 backdrop-blur-sm">
              <span>{data.developmentProcess.label || 'Working Methodology'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {data.developmentProcess.heading || 'Our 4-Stage Development Process'}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {data.developmentProcess.subtitle}
            </p>
          </div>

          {/* 4 Process Cards with horizontal flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {data.developmentProcess.steps.map((step, idx) => {
              const cleanKey = (step.icon || '').toLowerCase();
              const IconComp = PROCESS_ICON_MAP[cleanKey] || Rocket;

              return (
                <div
                  key={step.step || idx}
                  className="bg-slate-800/80 rounded-2xl p-6 sm:p-7 border border-slate-700/80 hover:border-blue-400/50 hover:bg-slate-800 transition-all duration-300 flex flex-col justify-between group shadow-lg"
                >
                  <div>
                    {/* Step Number & Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-3xl font-black text-blue-400/60 group-hover:text-blue-400 transition-colors">
                        {step.step}
                      </span>
                      <div className="w-12 h-12 rounded-xl bg-slate-700/80 group-hover:bg-[#0B3D91] text-blue-300 group-hover:text-white flex items-center justify-center transition-colors">
                        <IconComp className="w-6 h-6" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-sm text-slate-300 leading-relaxed font-normal">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 10: INDUSTRY SERVE                                */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100 mb-3">
                  <span>{data.industryServe.label || 'Industry Serve'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {data.industryServe.heading ||
                    'Tailored Digital Solutions Across Diverse Global Sectors'}
                </h2>
                <p className="mt-3 text-slate-600 text-base leading-relaxed">
                  {data.industryServe.subtitle}
                </p>
              </div>

              {/* Industries List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {data.industryServe.industries.map((ind, idx) => {
                  const IconComp = INDUSTRY_ICONS[idx % INDUSTRY_ICONS.length];
                  return (
                    <div
                      key={idx}
                      className="flex items-center space-x-3.5 p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-[#0B3D91] hover:shadow-md transition-all duration-200 group"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800 leading-snug">
                        {ind}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Graphic */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-50 p-6 flex items-center justify-center group">
                <Image
                  src={data.industryServe.image || '/images/about/industry-serve-illustration.svg'}
                  alt="Industries We Serve"
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 11: TECHNOLOGY STACK                              */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
              <Code2 className="w-3.5 h-3.5 text-[#0B3D91]" />
              <span>Technology Stack</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Engineered with Enterprise-Grade Modern Technologies
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              We leverage production-hardened frameworks and scalable database architectures.
            </p>
          </div>

          {/* Dynamic Technologies Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {data.technologies && data.technologies.length > 0 ? (
              data.technologies.slice(0, 12).map((tech) => (
                <div
                  key={tech.id}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0B3D91] transition-all flex flex-col items-center text-center group"
                >
                  <div className="w-12 h-12 relative flex items-center justify-center mb-2.5">
                    {tech.logoUrl ? (
                      <Image
                        src={tech.logoUrl}
                        alt={tech.name}
                        width={40}
                        height={40}
                        className="object-contain max-h-10 group-hover:scale-110 transition-transform"
                      />
                    ) : (
                      <Code className="w-8 h-8 text-[#0B3D91]" />
                    )}
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-[#0B3D91] transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))
            ) : (
              // Default fallback stack if none yet loaded
              [
                { name: 'Next.js 15', icon: 'Globe' },
                { name: 'React 19', icon: 'Code' },
                { name: 'Node.js', icon: 'Server' },
                { name: 'TypeScript', icon: 'Code2' },
                { name: 'MySQL', icon: 'Layers' },
                { name: 'Flutter', icon: 'Smartphone' },
              ].map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs hover:shadow-md hover:border-[#0B3D91] transition-all flex flex-col items-center text-center group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center mb-2.5">
                    <Code className="w-5 h-5" />
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {tech.name}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 12: CORPORATE CONTACT CTA BANNER                  */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-[#0B3D91] via-[#093278] to-[#041635] text-white p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
            {/* Ambient Background Accents */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center space-x-2 bg-white/10 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-200 border border-white/15">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start a Conversation</span>
                </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                  {data.ctaButtons?.contactCta?.heading ||
                    'Have a Project in Mind? Let’s Build Something Great Together.'}
                </h2>
                <p className="text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                  {data.ctaButtons?.contactCta?.subtitle ||
                    'Schedule a discovery session with our senior solution architects for an initial technical blueprint and timeline estimate.'}
                </p>

                {/* Direct Contact Links */}
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-blue-100">
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center space-x-2 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    <Phone className="w-4 h-4 text-emerald-400" />
                    <span>{phone}</span>
                  </a>
                  <a
                    href={`mailto:${mail}`}
                    className="inline-flex items-center space-x-2 hover:text-white transition-colors bg-white/10 px-3 py-1.5 rounded-lg border border-white/10"
                  >
                    <Mail className="w-4 h-4 text-blue-300" />
                    <span>{mail}</span>
                  </a>
                </div>
              </div>

              {/* Action Button */}
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link
                  href={data.ctaButtons?.contactCta?.buttonLink || '/contact'}
                  className="inline-flex items-center space-x-2.5 px-8 py-4 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-bold text-base shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
                >
                  <span>{data.ctaButtons?.contactCta?.buttonText || 'Get in Touch'}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 13: SHARED HEADER & FOOTER                        */}
      {/* Rendered natively via app/layout.tsx                       */}
      {/* ========================================================= */}
    </div>
  );
}
