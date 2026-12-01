'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  Smartphone,
  Cpu
} from 'lucide-react';
import type { HomepageContentData, CompanyInfoData } from '@/lib/types';

interface HeroSliderProps {
  content?: HomepageContentData;
  companyInfo?: CompanyInfoData;
  customSlides?: any[];
}

export default function HeroSlider({ content, companyInfo, customSlides }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const defaultSlides = [
    {
      id: 1,
      badge: content?.heroBadge || "Trusted Technology & Software Engineering Partner",
      badgeColor: "bg-blue-50 text-[#0B3D91] border-blue-200",
      headingLine1: "Custom Digital Solutions for",
      headingLine2: "Modern Businesses",
      description:
        content?.heroSubheading ||
        "We build innovative websites, mobile applications, and intelligent software systems that help forward-looking businesses scale with confidence.",
      primaryCta: { label: "Get Started", href: "/contact" },
      secondaryCta: { label: "Explore Our Services", href: "/services" },
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
      imageTag: "Enterprise Software Craftsmanship",
      highlights: [
        { label: `${companyInfo?.projectsDelivered || 250}+ Projects Delivered`, icon: CheckCircle2, color: "text-[#EF4444]" },
        { label: `${companyInfo?.happyClients || 180}+ Happy Clients`, icon: CheckCircle2, color: "text-[#0B3D91]" },
        { label: `${companyInfo?.yearsExperience || 8}+ Years In Tech`, icon: CheckCircle2, color: "text-emerald-600" },
      ],
    },
    {
      id: 2,
      badge: "Full-Cycle Cloud & Web Product Engineering",
      badgeColor: "bg-red-50 text-[#EF4444] border-red-200",
      headingLine1: "Enterprise Web Platforms &",
      headingLine2: "Scalable Cloud Architecture",
      description:
        "From modern React and Next.js interfaces to resilient Node.js, Python, and Laravel APIs, we build lightning-fast web solutions built for high concurrency.",
      primaryCta: { label: "Let's Talk", href: "/get-a-quote" },
      secondaryCta: { label: "View Our Work", href: "/portfolio" },
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      imageTag: "High-Throughput Web Systems",
      highlights: [
        { label: "Core Web Vitals Optimized", icon: Zap, color: "text-amber-500" },
        { label: "Strict ISO Security Hygiene", icon: ShieldCheck, color: "text-[#0B3D91]" },
        { label: "99.9% Uptime Architecture", icon: Globe, color: "text-emerald-600" },
      ],
    },
    {
      id: 3,
      badge: "Native & Cross-Platform Mobile Innovation",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      headingLine1: "Engaging Mobile Apps &",
      headingLine2: "AI-Powered Systems",
      description:
        "Smooth 60fps Flutter, iOS, and Android mobile applications paired with intelligent machine learning workflows that captivate millions of active users.",
      primaryCta: { label: "Request Free Quote", href: "/get-a-quote" },
      secondaryCta: { label: "Internship Programs", href: "/internship-list" },
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
      imageTag: "Cross-Platform Mobile Apps",
      highlights: [
        { label: "Flutter & React Native", icon: Smartphone, color: "text-[#EF4444]" },
        { label: "AI & ML Integration", icon: Cpu, color: "text-[#0B3D91]" },
        { label: "Dedicated 1-on-1 Leads", icon: Sparkles, color: "text-purple-600" },
      ],
    },
  ];

  const activeCustomSlides = customSlides ? customSlides.filter((s: any) => s.status === 'Active') : [];
  const slides =
    activeCustomSlides.length > 0
      ? activeCustomSlides.map((s: any, idx: number) => ({
          id: s.id || idx + 1,
          badge: s.subtitle || content?.heroBadge || "Enterprise Technology Partner",
          badgeColor: "bg-blue-50 text-[#0B3D91] border-blue-200",
          headingLine1: s.title || "Custom Digital Solutions for",
          headingLine2: "",
          description: s.description || content?.heroSubheading || "We build innovative software platforms.",
          primaryCta: { label: s.buttonText || "Get Started", href: s.buttonLink || "/contact" },
          secondaryCta: { label: s.secondaryButtonText || "Explore Services", href: s.secondaryButtonLink || "/services" },
          image: s.imageUrl || "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
          imageTag: s.altText || "Enterprise Software Craftsmanship",
          highlights: [
            { label: `${companyInfo?.projectsDelivered || 250}+ Projects Delivered`, icon: CheckCircle2, color: "text-[#EF4444]" },
            { label: `${companyInfo?.happyClients || 180}+ Happy Clients`, icon: CheckCircle2, color: "text-[#0B3D91]" },
            { label: `${companyInfo?.yearsExperience || 8}+ Years In Tech`, icon: CheckCircle2, color: "text-emerald-600" },
          ],
        }))
      : defaultSlides;

  const totalSlides = slides.length;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(nextSlide, 6500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentSlide]);

  const slide = slides[currentSlide];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-white to-white py-12 lg:py-20 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative Brand Accent Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-red-100/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[460px]">
          {/* Left Column: Slide Content */}
          <div className="lg:col-span-7 space-y-6 text-left transition-all duration-500">
            {/* Introductory Badge */}
            <div
              key={`badge-${slide.id}`}
              className={`inline-flex items-center space-x-2 bg-white px-3.5 py-1.5 rounded-full border shadow-xs text-xs font-semibold ${slide.badgeColor} animate-in fade-in duration-300`}
            >
              <span className="flex h-2 w-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span>{slide.badge}</span>
            </div>

            {/* Main Heading */}
            <h1
              key={`h1-${slide.id}`}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15] animate-in fade-in slide-in-from-bottom-2 duration-400"
            >
              {slide.headingLine1}{' '}
              <span className="text-[#0B3D91] relative inline-block">
                {slide.headingLine2}
                <svg
                  className="absolute left-0 -bottom-2 w-full h-2 text-[#EF4444]"
                  viewBox="0 0 100 10"
                  preserveAspectRatio="none"
                >
                  <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Description */}
            <p
              key={`desc-${slide.id}`}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-3 duration-500"
            >
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-1">
              <Link
                href={slide.primaryCta.href}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl shadow-lg shadow-red-500/20 hover:shadow-red-500/35 transition-all duration-200 group cursor-pointer"
              >
                <span>{slide.primaryCta.label}</span>
                <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href={slide.secondaryCta.href}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm sm:text-base font-bold text-[#0B3D91] bg-white hover:bg-blue-50 border-2 border-[#0B3D91] rounded-xl transition-all duration-200 cursor-pointer"
              >
                <span>{slide.secondaryCta.label}</span>
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {slide.highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="flex items-center space-x-2">
                    <Icon className={`w-4 h-4 ${h.color} shrink-0`} />
                    <span className="text-xs font-semibold text-slate-700">{h.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual / Graphic */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-lg aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 group">
              <Image
                key={`img-${slide.id}`}
                src={slide.image}
                alt={slide.headingLine1}
                fill
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700 animate-in fade-in duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              {/* Tag overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-md flex items-center justify-between text-xs font-bold text-slate-800">
                <span>{slide.imageTag}</span>
                <span className="text-[#0B3D91] flex items-center">
                  <span>Aarnik Verified</span>
                  <CheckCircle2 className="w-3.5 h-3.5 ml-1 text-emerald-600" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls Bar */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
          {/* Pagination Indicators */}
          <div className="flex items-center space-x-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx ? 'w-8 bg-[#0B3D91]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Previous / Next Controls */}
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={prevSlide}
              className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0B3D91] hover:text-white hover:border-[#0B3D91] flex items-center justify-center text-slate-700 transition-colors shadow-xs cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0B3D91] hover:text-white hover:border-[#0B3D91] flex items-center justify-center text-slate-700 transition-colors shadow-xs cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

