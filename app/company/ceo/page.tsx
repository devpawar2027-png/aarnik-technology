import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  ChevronRight,
  Home,
  ArrowRight,
  ExternalLink,
  Award,
  Users,
  Briefcase,
  GraduationCap,
  Presentation,
  CheckCircle2,
  Phone,
  Mail,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { getCeoPageData, CeoPageCompleteData } from '@/lib/ceo-service';

// Dynamic SEO metadata
export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getCeoPageData();
    return {
      title: data.banner.metaTitle || 'CEO & Founder - Akash Padhiyar | Aarnik Technology',
      description:
        data.banner.metaDescription ||
        'Read the vision, background, key strengths, and message from Akash Padhiyar, CEO & Founder of Aarnik Technology.',
      keywords:
        data.banner.metaKeywords ||
        'akash padhiyar, ceo aarnik technology, ceo akash technolabs, leadership, software engineering',
      authors: [{ name: data.banner.metaAuthor || 'Aarnik Technology' }],
      openGraph: {
        title: data.banner.metaTitle || 'CEO & Founder - Akash Padhiyar',
        description: data.banner.metaDescription,
        images: [data.about.profileImage || '/images/ceo/akash-padhiyar-ceo.svg'],
      },
    };
  } catch (e) {
    return {
      title: 'CEO & Founder - Akash Padhiyar | Aarnik Technology',
      description: 'Leadership vision and executive message from the CEO.',
    };
  }
}

export default async function CeoPage() {
  const data: CeoPageCompleteData = await getCeoPageData();

  const phone = data.projectSettings?.contactNumber || '+91 95862 48516';
  const mail = data.projectSettings?.mailId || 'info@aarniktechnology.com';

  const activeStrengths = (data.strengths || [])
    .filter((s) => s.status === 'Active')
    .sort((a, b) => a.sequence - b.sequence);

  const activeTechs = (data.technologies || [])
    .filter((t) => t.status === 'Active')
    .sort((a, b) => a.sequence - b.sequence);

  return (
    <div className="bg-white text-slate-800 antialiased selection:bg-[#0B3D91] selection:text-white">
      {/* ========================================================= */}
      {/* SECTION 1: CEO BANNER AND BREADCRUMB                      */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#051937] via-[#0B3D91] to-[#041635] text-white py-16 sm:py-20 lg:py-24">
        {/* Background Graphic Pattern */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          {data.banner.bannerImage && (
            <Image
              src={data.banner.bannerImage}
              alt="CEO Banner Graphic"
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
              {data.banner.breadcrumbCurrent || 'CEO'}
            </span>
          </nav>

          {/* Banner Title & Subtitle */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {data.banner.title || 'CEO'}
          </h1>
          <p className="mt-4 text-base sm:text-lg md:text-xl text-blue-100 max-w-3xl mx-auto font-normal leading-relaxed">
            {data.banner.subtitle ||
              'Visionary Leadership & Scalable Engineering Craftsmanship'}
          </p>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: ABOUT CEO                                      */}
      {/* ========================================================= */}
      {data.about.isVisible && (
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Portrait & Executive Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-50 group">
                  <Image
                    src={data.about.profileImage || '/images/ceo/akash-padhiyar-ceo.svg'}
                    alt={data.about.altText || data.about.name}
                    fill
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-500 ease-out"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                    <h3 className="text-2xl font-extrabold tracking-tight">
                      {data.about.name}
                    </h3>
                    <p className="text-sm text-blue-200 font-semibold mt-0.5">
                      {data.about.designation}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      Aarnik Technology &amp; Akash Technolabs
                    </p>
                  </div>
                </div>

                {/* Floating Metric Badge */}
                <div className="absolute -bottom-6 -right-3 sm:-bottom-8 sm:-right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-2xl border border-blue-100 flex items-center space-x-4 z-10">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#0B3D91] to-[#1e58b8] text-white flex items-center justify-center font-black text-xl sm:text-2xl shadow-md shrink-0">
                    {data.about.yearsExperience}+
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      Years in IT Industry
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Founder &amp; Chief Executive
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Biography & Metrics */}
              <div className="lg:col-span-7 space-y-6 pt-4 lg:pt-0">
                <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
                  <Sparkles className="w-3.5 h-3.5 text-[#0B3D91]" />
                  <span>About CEO</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
                  {data.about.heading ||
                    'Architecting Digital Transformation with Precision, Agility & Integrity'}
                </h2>

                <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-medium">
                  {data.about.shortBio}
                </p>

                {/* Verified Leadership Highlights Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 flex flex-col items-center text-center">
                    <Briefcase className="w-5 h-5 text-[#0B3D91] mb-1.5" />
                    <span className="text-xl sm:text-2xl font-black text-slate-900">
                      {data.about.projectsCount}+
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                      Client Projects
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-red-50/60 border border-red-100 flex flex-col items-center text-center">
                    <GraduationCap className="w-5 h-5 text-[#EF4444] mb-1.5" />
                    <span className="text-xl sm:text-2xl font-black text-slate-900">
                      {data.about.studentsCount.toLocaleString()}+
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                      Mentored &amp; Trained
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 flex flex-col items-center text-center">
                    <Presentation className="w-5 h-5 text-emerald-600 mb-1.5" />
                    <span className="text-xl sm:text-2xl font-black text-slate-900">
                      {data.about.talksCount}+
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                      Expert Talks
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-100 flex flex-col items-center text-center">
                    <Award className="w-5 h-5 text-amber-600 mb-1.5" />
                    <span className="text-xl sm:text-2xl font-black text-slate-900">
                      {data.about.yearsExperience}+
                    </span>
                    <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-0.5">
                      Years Leadership
                    </span>
                  </div>
                </div>

                {/* Biography Paragraphs */}
                <div className="space-y-4 pt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
                  {data.about.paragraphs && data.about.paragraphs.length > 0 ? (
                    data.about.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
                  ) : (
                    <p>{data.about.detailedBio}</p>
                  )}
                </div>

                {/* ========================================================= */}
                {/* SECTION 3: KNOW MORE BUTTON                               */}
                {/* ========================================================= */}
                <div className="pt-4 flex items-center gap-4">
                  <a
                    href={data.about.knowMoreUrl || 'https://akashsir.com'}
                    target={data.about.knowMoreTarget || '_blank'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl bg-[#0B3D91] hover:bg-[#082b66] text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <span>{data.about.knowMoreLabel || 'Know More'}</span>
                    <ExternalLink className="w-4 h-4 ml-1" />
                  </a>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm sm:text-base border border-slate-300 hover:border-[#EF4444] hover:text-[#EF4444] transition-all duration-300"
                  >
                    <span>Get in Touch</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* SECTION 4: MY KEY STRENGTHS                               */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-red-100">
              <Zap className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>Core Competencies</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              My Key Strengths
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Strategic pillars of technical mastery, agile management, and performance-driven results that drive our organization forward.
            </p>
          </div>

          {/* 4 Strength Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {activeStrengths.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  {/* Visual Illustration */}
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-5 bg-slate-50 p-2 border border-slate-100">
                    <Image
                      src={item.image}
                      alt={item.altText || item.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2.5">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span>Pillar {idx + 1}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: WORKING TECHNOLOGICAL EXPERTISE                */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
              <Award className="w-3.5 h-3.5 text-[#0B3D91]" />
              <span>Full-Stack Capabilities</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Working Technological Expertise
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Hands-on leadership across industry-benchmark programming languages, enterprise backend runtimes, and modern mobile app platforms.
            </p>
          </div>

          {/* 7 Technologies Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6">
            {activeTechs.map((tech) => (
              <div
                key={tech.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-[#0B3D91] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="relative w-14 h-14 rounded-xl overflow-hidden p-2 mb-3 bg-slate-50 group-hover:bg-blue-50 transition-colors flex items-center justify-center">
                  <Image
                    src={tech.logoUrl}
                    alt={tech.name}
                    width={44}
                    height={44}
                    className="object-contain max-h-11 group-hover:scale-110 transition-transform"
                  />
                </div>
                <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors">
                  {tech.name}
                </h4>
                <span className="text-[11px] text-slate-500 font-medium mt-0.5">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: MESSAGE FROM CEO (VIDEO)                       */}
      {/* ========================================================= */}
      {data.messageVideo.isVisible && (
        <section className="py-16 sm:py-20 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
          {/* Ambient Lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-14">
              <div className="inline-flex items-center space-x-2 bg-white/10 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/10 backdrop-blur-sm">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Executive Address</span>
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {data.messageVideo.heading || 'Message From CEO'}
              </h2>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                {data.messageVideo.subtitle}
              </p>
            </div>

            {/* Video Player Container (16:9 Aspect Ratio) */}
            <div className="max-w-4xl mx-auto">
              <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl border border-slate-700 bg-black">
                <iframe
                  src={data.messageVideo.embedUrl}
                  title={data.messageVideo.videoTitle || 'Message From CEO'}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {data.messageVideo.description && (
                <p className="text-slate-400 text-center text-xs sm:text-sm mt-4 max-w-2xl mx-auto leading-relaxed">
                  {data.messageVideo.description}
                </p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* SECTION 7: CONTACT US AND MAIL US (CTA)                   */}
      {/* ========================================================= */}
      {data.contactCta.isVisible && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-3 mb-10 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Get In Touch With Our Leadership Desk
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                {data.contactCta.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Card 1: Contact Us */}
              <div className="bg-gradient-to-br from-blue-50/80 to-white rounded-3xl p-8 border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#0B3D91] text-white flex items-center justify-center mb-5 shadow-md shadow-blue-900/20 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    {data.contactCta.contactHeading || 'Contact Us'}
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Speak directly with our technical consultants and executive team.
                  </p>
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="text-lg sm:text-xl font-extrabold text-[#0B3D91] hover:text-[#082b66] transition-colors block"
                  >
                    {phone}
                  </a>
                </div>

                <div className="pt-6 mt-4 border-t border-blue-100">
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center text-xs font-bold text-[#0B3D91] hover:underline"
                  >
                    <span>Call Executive Office &rarr;</span>
                  </a>
                </div>
              </div>

              {/* Card 2: Mail Us */}
              <div className="bg-gradient-to-br from-red-50/80 to-white rounded-3xl p-8 border border-red-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#EF4444] text-white flex items-center justify-center mb-5 shadow-md shadow-red-900/20 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    {data.contactCta.mailHeading || 'Mail Us'}
                  </h3>
                  <p className="text-xs text-slate-500 mb-4">
                    Send detailed RFP requirements, consulting requests, or partnership proposals.
                  </p>
                  <a
                    href={`mailto:${mail}`}
                    className="text-lg sm:text-xl font-extrabold text-[#EF4444] hover:text-[#DC2626] transition-colors block break-all"
                  >
                    {mail}
                  </a>
                </div>

                <div className="pt-6 mt-4 border-t border-red-100">
                  <a
                    href={`mailto:${mail}`}
                    className="inline-flex items-center text-xs font-bold text-[#EF4444] hover:underline"
                  >
                    <span>Send Written Inquiry &rarr;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* SECTION 8: GLOBAL HEADER & FOOTER                         */}
      {/* Rendered natively via app/layout.tsx                       */}
      {/* ========================================================= */}
    </div>
  );
}
