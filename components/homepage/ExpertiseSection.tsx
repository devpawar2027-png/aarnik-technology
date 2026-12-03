'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Cpu,
  Globe,
  Smartphone,
  Layers,
  GraduationCap,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import type { ServiceData } from '@/lib/types';

interface ExpertiseSectionProps {
  services?: ServiceData[];
}

export default function ExpertiseSection({ services }: ExpertiseSectionProps) {
  const defaultExpertiseItems = [
    {
      slug: 'website-maintenance-development',
      title: 'Website Maintenance Development',
      description: 'Proactive 24/7 monitoring, security hardening, database optimization, and high-priority uptime SLA retainers.',
      icon: ShieldCheck,
      href: '/services/website-maintenance-development',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      tag: '24/7 Support',
      tagColor: 'bg-emerald-50 text-emerald-700',
    },
    {
      slug: 'ai-ml-development',
      title: 'AI ML Development',
      description: 'Custom predictive algorithms, computer vision pipelines, natural language processing, and automated enterprise agents.',
      icon: Cpu,
      href: '/services/ai-ml-development',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
      tag: 'Next-Gen AI',
      tagColor: 'bg-purple-50 text-purple-700',
    },
    {
      slug: 'react-js-development',
      title: 'React JS Development',
      description: 'Lightning-fast server components, interactive portals, and SaaS platforms built using Next.js, React, Node.js, and Laravel.',
      icon: Globe,
      href: '/services/react-js-development',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      tag: 'Web Platforms',
      tagColor: 'bg-blue-50 text-[#0B3D91]',
    },
    {
      slug: 'flutter-app-development',
      title: 'Flutter App Development',
      description: 'Native iOS (Swift), Android (Kotlin), and cross-platform Flutter mobile applications crafted for smooth 60fps performance.',
      icon: Smartphone,
      href: '/services/flutter-app-development',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
      tag: 'iOS & Android',
      tagColor: 'bg-red-50 text-[#EF4444]',
    },
    {
      slug: 'custom-development',
      title: 'Custom Development',
      description: 'Tailor-made enterprise software systems, automated supply chain portals, and internal workflows engineered to reduce costs.',
      icon: Layers,
      href: '/services/custom-development',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
      tag: 'Enterprise Systems',
      tagColor: 'bg-cyan-50 text-cyan-700',
    },
    {
      slug: 'mern-stack-development',
      title: 'MERN Stack Development',
      description: 'Full-stack JavaScript web applications engineered with MongoDB, Express.js, React.js, and Node.js for rapid scalability.',
      icon: GraduationCap,
      href: '/services/mern-stack-development',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      tag: 'Full Stack',
      tagColor: 'bg-amber-50 text-amber-800',
    },
  ];

  const expertiseItems = services !== undefined
    ? defaultExpertiseItems
        .filter((item) => services.some((s) => s.slug === item.slug))
        .map((item) => {
          const dbService = services.find((s) => s.slug === item.slug)!;
          return {
            ...item,
            title: dbService.title || item.title,
            description: dbService.shortDescription || item.description,
            image: dbService.feature || dbService.featuredImage || item.image,
            href: `/services/${dbService.slug}`,
          };
        })
    : defaultExpertiseItems;

  return (
    <section className="py-20 bg-white" id="expertise">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Proven Specializations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Core <span className="text-[#0B3D91]">Technical Expertise</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            Delivering precision engineering, modern technical craftsmanship, and mission-critical solutions across 6 key technology pillars.
          </p>
        </div>

        {/* 6 Cards Grid */}
        {expertiseItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
              >
                <Link href={item.href} className="block">
                  {/* Visual Image */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-black/20 to-transparent" />

                    <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-xs ${item.tagColor}`}>
                      {item.tag}
                    </div>

                    <div className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-white text-[#0B3D91] flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>

                {/* Footer Action */}
                <div className="px-6 pb-6 pt-2">
                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={item.href}
                      className="inline-flex items-center text-xs font-bold text-[#0B3D91] group-hover:text-[#EF4444] transition-colors"
                    >
                      <span>Explore Expertise</span>
                      <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        ) : (
          <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-10 text-center max-w-xl mx-auto">
            <p className="text-sm font-semibold text-slate-700">
              No expertise services are currently published.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

