'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Globe,
  Smartphone,
  Layers,
  Palette,
  ShoppingCart,
  TrendingUp,
  Monitor,
  ShieldCheck,
  ArrowRight,
  Code,
  Sparkles,
  Cpu,
  Database
} from 'lucide-react';
import { ServiceData } from '@/lib/types';

interface ServicesSectionProps {
  services: ServiceData[];
}

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  Layers,
  Palette,
  ShoppingCart,
  TrendingUp,
  Monitor,
  ShieldCheck,
  Code,
  Cpu,
  Database,
};

export default function ServicesSection({ services }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'web', label: 'Web Development' },
    { id: 'mobile', label: 'Mobile Development' },
    { id: 'software', label: 'Software Development' },
    { id: 'marketing', label: 'Digital Marketing' },
    { id: 'ai', label: 'AI & Data Solutions' },
  ];

  // Helper to categorize services cleanly
  const matchesCategory = (svc: ServiceData, cat: string) => {
    if (cat === 'all') return true;
    const lowerTitle = (svc.title || '').toLowerCase();
    const lowerCategory = (svc.category || '').toLowerCase();
    const lowerSub = (svc.subtitle || '').toLowerCase();
    const text = `${lowerTitle} ${lowerCategory} ${lowerSub}`;

    if (cat === 'web') {
      return svc.assignedCategory === 'web' || text.includes('web') || text.includes('react') || text.includes('node') || text.includes('angular') || text.includes('laravel') || text.includes('python') || text.includes('mern') || text.includes('cross platform');
    }
    if (cat === 'mobile') {
      return svc.assignedCategory === 'mobile' || text.includes('mobile') || text.includes('flutter') || text.includes('android') || text.includes('ios');
    }
    if (cat === 'software') {
      return text.includes('software') || text.includes('erp') || text.includes('crm') || text.includes('custom') || text.includes('maintenance') || text.includes('ecommerce');
    }
    if (cat === 'marketing') {
      return svc.assignedCategory === 'marketing' || text.includes('marketing') || text.includes('seo') || text.includes('digital') || text.includes('social');
    }
    if (cat === 'ai') {
      return text.includes('ai') || text.includes('ml') || text.includes('data') || text.includes('machine') || text.includes('analytics');
    }
    return true;
  };

  const filteredServices = services.filter((s) => matchesCategory(s, activeCategory));

  return (
    <section className="py-20 lg:py-24 bg-slate-50/70" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>End-to-End Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Services That <span className="text-[#0B3D91]">Help Your Business Grow</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Full-cycle software engineering, responsive websites, cross-platform mobile apps, and growth marketing tailored to accelerate your market leadership.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B3D91] text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/80'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Services Cards Grid */}
        {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.icon] || Code;
            const cardImg =
              service.feature ||
              service.featuredImage ||
              service.banner ||
              service.image1 ||
              'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80';

            return (
              <div
                key={service.slug}
                className="group relative bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {/* Card Image Banner */}
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={cardImg}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-black/20 to-transparent" />

                    {/* Floating Icon */}
                    <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-white text-[#0B3D91] shadow-md flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-2.5">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors line-clamp-1">
                      {service.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Bottom CTA Action */}
                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center text-xs font-bold text-[#0B3D91] group-hover:text-[#EF4444] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center max-w-xl mx-auto">
            <p className="text-sm font-semibold text-slate-700">
              No services are currently published.
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Services added from the Admin Panel will appear here automatically.
            </p>
          </div>
        )}

        {/* Bottom Banner */}
        <div className="mt-14 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-xs text-xs sm:text-sm text-slate-700">
            <span>Looking for custom technology consulting or dedicated enterprise developers?</span>
            <Link
              href="/services"
              className="font-bold text-[#0B3D91] hover:text-[#EF4444] inline-flex items-center"
            >
              <span>Explore All Services</span>
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
