'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Laptop,
  Users,
  Code2,
  Calendar,
  Award,
  Building2,
  CheckCircle2,
  ArrowRight,
  Sun,
  GraduationCap,
  BookOpen,
  Briefcase,
  Snowflake,
  Wifi,
  ChevronDown,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  UserCheck,
  CloudLightning,
  FileCheck,
  DollarSign,
  MessageSquare,
  Monitor,
  GitBranch,
  TrendingUp,
  Layers,
  Terminal,
  Server,
  Database,
  Smartphone,
  Cpu,
  Globe,
  Palette,
  Send,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type { InternshipLandingCompleteData } from '@/lib/internship-landing-types';
import InternshipProgramCard from './InternshipProgramCard';

// Map icon string names to Lucide components
const iconMap: Record<string, React.ElementType> = {
  Laptop,
  Users,
  Code2,
  Calendar,
  Award,
  Building2,
  Sun,
  GraduationCap,
  BookOpen,
  Briefcase,
  Snowflake,
  Wifi,
  UserCheck,
  CloudLightning,
  FileCheck,
  DollarSign,
  MessageSquare,
  Monitor,
  GitBranch,
  TrendingUp,
  Terminal,
  Layers,
  Server,
  Database,
  Smartphone,
  Cpu,
  Globe,
  Palette,
  Sparkles,
};

// Animated Counter Sub-component
function AnimatedCounterCard({ number, sign, name, icon }: { number: number; sign: string; name: string; icon: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const duration = 1800; // ms
          const steps = 60;
          const stepTime = duration / steps;
          const increment = number / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
              setCount(number);
              clearInterval(timer);
            } else {
              setCount(Math.ceil(current));
            }
          }, stepTime);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [number, hasAnimated]);

  const IconComponent = iconMap[icon] || Award;

  return (
    <div
      ref={ref}
      className="group relative bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-6 sm:p-7 flex flex-col items-center text-center overflow-hidden"
    >
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B3D91]/10 to-[#DC2626]/10 text-[#0B3D91] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#0B3D91] group-hover:text-white transition-all duration-300">
        <IconComponent className="w-7 h-7" />
      </div>
      <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight flex items-center justify-center">
        <span>{count}</span>
        <span className="text-[#DC2626] ml-0.5">{sign}</span>
      </div>
      <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2 tracking-wide uppercase">{name}</p>
    </div>
  );
}

export default function InternshipLandingClient({ data }: { data: InternshipLandingCompleteData }) {
  const {
    banner,
    intro,
    whyChooseUs,
    counters,
    internshipTypes,
    technologies,
    internshipModels,
    highlights,
    trendingInternships,
    galleryPhotos,
    faqs,
    careerGuidance,
    projectSettings,
  } = data;

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inquiry Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    technology: technologies.length > 0 ? technologies[0].name : 'Python Internship',
    message: '',
  });
  const [formStatus, setFormStatus] = useState<{ loading: boolean; success: boolean; message: string | null }>({
    loading: false,
    success: false,
    message: null,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyNowClick = (techName?: string) => {
    if (techName) {
      setFormData((prev) => ({ ...prev, technology: techName }));
    }
    const formSection = document.getElementById('inquiry-section');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: false, message: null });

    try {
      const res = await fetch('/api/inquiries/internship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setFormStatus({
          loading: false,
          success: true,
          message: result.message || 'Your inquiry has been submitted successfully!',
        });
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          technology: technologies.length > 0 ? technologies[0].name : 'Python Internship',
          message: '',
        });
      } else {
        setFormStatus({
          loading: false,
          success: false,
          message: result.error || 'Failed to submit inquiry. Please try again.',
        });
      }
    } catch (err: any) {
      setFormStatus({
        loading: false,
        success: false,
        message: 'Network error. Please try again or reach out to us directly.',
      });
    }
  };

  return (
    <div className="bg-[#f8fafc] text-slate-800 antialiased selection:bg-[#0B3D91] selection:text-white">
      {/* ========================================================= */}
      {/* SECTION 1: BANNER & BREADCRUMBS                           */}
      {/* ========================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071E4A] via-[#0B3D91] to-[#0A2558] text-white pt-28 pb-20 sm:pt-32 sm:pb-24">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(220,38,38,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.08),transparent_50%)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="inline-flex items-center space-x-2 text-xs sm:text-sm font-medium text-blue-200 mb-6 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
            <Link href="/" className="hover:text-white transition-colors">
              {banner.breadcrumbHome || 'Home'}
            </Link>
            <span className="text-white/40">/</span>
            <span className="text-white font-semibold">{banner.breadcrumbCurrent || 'Internship'}</span>
          </nav>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {banner.title}
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-base sm:text-lg lg:text-xl text-blue-100/90 max-w-3xl mx-auto font-normal leading-relaxed">
            {banner.subtitle}
          </p>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleApplyNowClick()}
              className="px-7 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 hover:shadow-red-600/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
            >
              Apply For Internship
            </button>
            <Link
              href="/internship-list"
              className="px-7 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-sm sm:text-base backdrop-blur-md border border-white/20 hover:-translate-y-0.5 transition-all duration-200"
            >
              Explore All Programs &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 2: INTERNSHIP INTRODUCTION                       */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-xs font-bold text-[#0B3D91] uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
                <span>{intro.badge}</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                {intro.heading}
              </h2>

              <p className="text-base sm:text-lg font-semibold text-[#0B3D91]">
                {intro.subheading}
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {intro.description}
              </p>

              {/* Checkpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {intro.checkpoints.map((pt, idx) => (
                  <div key={idx} className="flex items-start space-x-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">{pt}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleApplyNowClick()}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-[#0B3D91] hover:bg-[#072d6e] text-white font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>Register Your Interest</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
                >
                  <span>About Our Company</span>
                </Link>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-2xl bg-gradient-to-br from-slate-900 to-[#071E4A] p-8 text-white space-y-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="text-xs font-mono uppercase text-red-400 font-bold tracking-wider">Fast-Track Admissions</div>
                  <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold border border-emerald-400/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Live Batches</span>
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-slate-200">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="font-bold text-white mb-1">Corporate IT Workstations</div>
                    <p className="text-slate-300 text-xs">High-speed dual-monitor development bays in Navrangpura, Ahmedabad.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="font-bold text-white mb-1">100% University Approvals</div>
                    <p className="text-slate-300 text-xs">Full SRS, DFD, ERD, and UML capstone project documentation signed off.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <div className="font-bold text-white mb-1">Pre-Placement Offers (PPO)</div>
                    <p className="text-slate-300 text-xs">Direct full-time junior developer conversion for top performing candidates.</p>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <p className="text-xs text-blue-200 mb-2">Need immediate consultation?</p>
                  <a
                    href={`tel:${projectSettings.contactNumber.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex items-center space-x-2 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#b91c1c] px-4 py-2 rounded-lg transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{projectSettings.contactNumber}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 3: WHY CHOOSE US (6 BENEFIT CARDS)                */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Unmatched Advantages</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Why Choose Aarnik Technology for Your Internship?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              We combine enterprise development rigor with structured pedagogical mentorship to ensure you launch your career with confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((card) => {
              const IconComp = iconMap[card.icon] || Laptop;
              return (
                <div
                  key={card.id}
                  className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-7 flex flex-col justify-between"
                >
                  <div className="absolute top-5 right-6 text-3xl font-black text-slate-100 group-hover:text-blue-50 transition-colors pointer-events-none select-none">
                    {card.number}
                  </div>

                  <div>
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center transition-all duration-300 mb-5">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2.5">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/internship-list"
              className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-xl bg-[#0B3D91] hover:bg-[#082b68] text-white font-bold text-sm shadow-md hover:-translate-y-0.5 transition-all"
            >
              <span>View All Internship Programs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 4: STATISTICS & COUNTERS                          */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-20 bg-gradient-to-r from-[#071E4A] via-[#0B3D91] to-[#0A2558] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {counters.map((c) => (
              <AnimatedCounterCard
                key={c.id}
                number={c.number}
                sign={c.sign}
                name={c.name}
                icon={c.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 5: INTERNSHIP TYPES (6 PROGRAM CARDS)             */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Flexible Academic Tracks</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Programs Tailored to Your Academic Semester
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Whether you need a mandatory university capstone project or a short-duration summer skill accelerator, we have the right track.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {internshipTypes.map((type) => {
              const IconComp = iconMap[type.icon] || GraduationCap;
              return (
                <div
                  key={type.id}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center transition-all">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#0B3D91] border border-blue-100">
                        {type.badge}
                      </div>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2">
                      {type.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                      {type.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Duration: <strong className="text-slate-800">{type.duration}</strong></span>
                    <button
                      type="button"
                      onClick={() => handleApplyNowClick(type.title)}
                      className="text-xs font-bold text-[#DC2626] hover:text-[#b91c1c] flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 6: TECHNOLOGY PROGRAMS (16 ITEMS)                 */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">High-Demand Domains</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Available Technology Specializations
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Explore 16+ core technical tracks covering web engineering, cross-platform mobile apps, cloud backends, and data science.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 sm:gap-5">
            {technologies.map((tech) => {
              const IconComp = iconMap[tech.icon] || Code2;
              return (
                <Link
                  key={tech.id}
                  href={`/internship-list?category=${tech.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#0B3D91] shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-5 flex flex-col justify-between"
                >
                  <div className="flex items-center space-x-3 mb-2.5">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center transition-all shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                      {tech.name}
                    </h3>
                  </div>

                  <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 leading-relaxed mb-3">
                    {tech.description || `Hands-on corporate live project training program in ${tech.name}.`}
                  </p>

                  <div className="text-[11px] font-bold text-[#DC2626] flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Track</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 7: INTERNSHIP MODELS (3 CARDS)                    */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Structured Learning Pathways</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Internship Engagement Models
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Choose the model that aligns with your timeline, graduation milestones, and career ambitions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {internshipModels.map((model) => {
              const isPopular = Boolean(model.popular);
              return (
                <div
                  key={model.id}
                  className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#071E4A] to-[#0B3D91] text-white shadow-2xl lg:-translate-y-2 border-2 border-blue-400/30'
                      : 'bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-xl text-slate-800'
                  }`}
                >
                  {model.badge && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#DC2626] text-white text-xs font-black uppercase tracking-wider shadow-md">
                      {model.badge}
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className={`text-xl font-black ${isPopular ? 'text-white' : 'text-slate-900'}`}>
                        {model.title}
                      </h3>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${isPopular ? 'bg-white/15 text-blue-200' : 'bg-slate-100 text-slate-600'}`}>
                        {model.duration}
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${isPopular ? 'text-blue-100/90' : 'text-slate-600'}`}>
                      {model.tagline}
                    </p>

                    <div className="space-y-3 mb-8">
                      {model.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start space-x-2.5 text-xs sm:text-sm">
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isPopular ? 'text-emerald-400' : 'text-emerald-600'}`} />
                          <span className={isPopular ? 'text-slate-200' : 'text-slate-700'}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleApplyNowClick(model.title)}
                    className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-md transition-all duration-200 cursor-pointer ${
                      isPopular
                        ? 'bg-[#DC2626] hover:bg-[#b91c1c] text-white shadow-red-600/30'
                        : 'bg-[#0B3D91] hover:bg-[#072a66] text-white'
                    }`}
                  >
                    {model.buttonText}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 8: INTERNSHIP HIGHLIGHTS (8 KEY POINTS)           */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Quality Standards</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Key Highlights of Our Internship Program
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              Engineered from the ground up to provide meaningful practical competency and genuine workplace readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {highlights.map((hl) => {
              const IconComp = iconMap[hl.icon] || Award;
              return (
                <div
                  key={hl.id}
                  className="group bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] group-hover:bg-[#0B3D91] group-hover:text-white flex items-center justify-center transition-all">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-300 group-hover:text-blue-200 transition-colors">
                        {hl.number}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors mb-2">
                      {hl.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {hl.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 9: TRENDING INTERNSHIPS (REAL POSTER CARDS)       */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Top Enrollment Choices</span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1.5">
                Trending Internship Programs
              </h2>
              <p className="text-slate-600 text-sm mt-2 max-w-xl">
                Explore our highest enrolled software engineering cohorts with live client projects and placement support.
              </p>
            </div>

            <Link
              href="/internship-list"
              className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-bold text-[#DC2626] hover:text-[#b91c1c] transition-colors"
            >
              <span>View All Programs ({trendingInternships.length}+)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingInternships.map((internship) => (
              <InternshipProgramCard key={internship.id} internship={internship} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 10: COMPANY LIFE & CULTURE GALLERY                */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Workplace Environment</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Life & Culture at Aarnik Technology
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3">
              A vibrant corporate development atmosphere fostering innovation, collaboration, technical seminars, and team celebrations.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {galleryPhotos.map((photo, pIdx) => (
              <div
                key={photo.id || pIdx}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <Image
                  src={photo.fileUrl || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80'}
                  alt={photo.caption || 'Aarnik Technology Work Environment'}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-xs font-bold text-white line-clamp-1">{photo.caption || 'Development Bay'}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-800 font-bold text-xs sm:text-sm shadow-xs hover:shadow-md transition-all"
            >
              <span>Explore Complete Culture Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#DC2626]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 11: FREQUENTLY ASKED QUESTIONS (ACCORDION)        */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Everything You Need to Know</span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-2">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              Got questions regarding eligibility, project documentation, stipends, or batch timings? We have answers.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, fIdx) => {
              const isOpen = openFaqIndex === fIdx;
              return (
                <div
                  key={faq.id || fIdx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'border-[#0B3D91] bg-blue-50/20 shadow-sm' : 'border-slate-200/80 bg-white hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : fIdx)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between space-x-4 cursor-pointer"
                  >
                    <span className={`text-sm sm:text-base font-bold ${isOpen ? 'text-[#0B3D91]' : 'text-slate-900'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#0B3D91]' : 'text-slate-400'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-blue-100/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 12: CAREER COUNSELING CTA                         */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-20 bg-gradient-to-r from-[#071E4A] via-[#0B3D91] to-[#0A2558] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {careerGuidance.heading}
          </h2>
          <p className="text-sm sm:text-base text-blue-100/90 max-w-2xl mx-auto leading-relaxed">
            {careerGuidance.description}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`tel:${projectSettings.contactNumber.replace(/[^0-9+]/g, '')}`}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-600/30 transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              <span>Call Us: {projectSettings.contactNumber}</span>
            </a>
            <a
              href={`https://api.whatsapp.com/send?phone=${projectSettings.whatsappNumber.replace(/[^0-9]/g, '')}&text=Hello%20Aarnik%20Technology,%20I%20am%20interested%20in%20an%20internship.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/30 transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp Counseling</span>
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* SECTION 13: CONTACT & INQUIRY FORM                        */}
      {/* ========================================================= */}
      <section id="inquiry-section" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Office Contacts */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs font-extrabold text-[#DC2626] uppercase tracking-wider">Admissions Desk</span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1.5">
                  Get in Touch with Our Mentorship Team
                </h2>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  Have questions about seats, project requirements, or GTU capstone project approvals? Visit our facility or contact us directly.
                </p>
              </div>

              <div className="space-y-5 text-xs sm:text-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Facility Location</h4>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">{projectSettings.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Direct Phone Inquiries</h4>
                    <p className="text-slate-600 mt-0.5">
                      <a href={`tel:${projectSettings.contactNumber.replace(/[^0-9+]/g, '')}`} className="hover:text-[#0B3D91]">
                        {projectSettings.contactNumber}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Admissions Email</h4>
                    <p className="text-slate-600 mt-0.5">
                      <a href={`mailto:${projectSettings.mailId}`} className="hover:text-[#0B3D91]">
                        {projectSettings.mailId}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Counseling Hours</h4>
                    <p className="text-slate-600 mt-0.5" dangerouslySetInnerHTML={{ __html: projectSettings.openingHours }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Inquiry Submission Form */}
            <div className="lg:col-span-7 bg-[#F8FAFC] rounded-3xl border border-slate-200/90 p-8 sm:p-10 shadow-sm">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
                Apply for Internship / Submit Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Fill in your details and our technical counseling coordinator will call you to schedule your technical discussion.
              </p>

              {formStatus.message && (
                <div
                  className={`p-4 rounded-xl text-xs sm:text-sm font-semibold mb-6 flex items-start space-x-2.5 ${
                    formStatus.success
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {formStatus.success ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span>{formStatus.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Rahul Patel"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0B3D91] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="rahul.patel@gmail.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0B3D91] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+91 98765 43210"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0B3D91] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      Technology Domain <span className="text-rose-600">*</span>
                    </label>
                    <select
                      name="technology"
                      value={formData.technology}
                      onChange={handleInputChange}
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0B3D91] bg-white"
                    >
                      {technologies.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                      <option value="Final Year Project (GTU/BE/MCA)">Final Year Project (GTU/BE/MCA)</option>
                      <option value="Summer Internship">Summer Internship</option>
                      <option value="NEP 120-Hours Track">NEP 120-Hours Track</option>
                      <option value="General Counseling">General Career Counseling</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    Your Message / College & Semester Details
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Mention your university (e.g. GTU, Nirma, PDPU), degree (BE/MCA/BCA), semester, and preferred start date..."
                    className="w-full p-3.5 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0B3D91] bg-white resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={formStatus.loading}
                  className="w-full py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white font-bold text-sm shadow-md shadow-red-600/20 hover:shadow-red-600/40 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-70"
                >
                  {formStatus.loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Internship Application</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
