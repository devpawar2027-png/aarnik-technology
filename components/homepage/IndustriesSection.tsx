'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCap,
  HeartPulse,
  ShoppingCart,
  Landmark,
  Truck,
  Factory,
  Store,
  Building2,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function IndustriesSection() {
  const industries = [
    {
      title: 'Education & EdTech',
      description: 'Interactive LMS portals, online examination portals, real-time student evaluation, and virtual classrooms.',
      icon: GraduationCap,
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=600&q=80',
      color: 'text-blue-600',
    },
    {
      title: 'Healthcare & Life Sciences',
      description: 'Telemedicine web apps, HIPAA-compliant patient portals, doctor appointment scheduling, and electronic health records.',
      icon: HeartPulse,
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
      color: 'text-red-500',
    },
    {
      title: 'E-Commerce & Marketplaces',
      description: 'High-converting omnichannel online stores, multi-vendor marketplace platforms, automated checkout, and Stripe integrations.',
      icon: ShoppingCart,
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=600&q=80',
      color: 'text-emerald-600',
    },
    {
      title: 'Banking & Fintech',
      description: 'Secure digital payment gateways, ledger bookkeeping systems, investment dashboards, and AML/KYC identity verification.',
      icon: Landmark,
      image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
      color: 'text-purple-600',
    },
    {
      title: 'Logistics & Supply Chain',
      description: 'Real-time GPS fleet tracking, automated warehouse inventory, driver route dispatch, and proof-of-delivery systems.',
      icon: Truck,
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
      color: 'text-amber-600',
    },
    {
      title: 'Manufacturing & Industrial',
      description: 'Enterprise ERP systems, factory machinery maintenance logs, production scheduling, and supply chain oversight.',
      icon: Factory,
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
      color: 'text-cyan-600',
    },
    {
      title: 'Retail & Consumer Goods',
      description: 'Point-of-sale cloud sync, customer loyalty engines, omnichannel inventory management, and personalized marketing.',
      icon: Store,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
      color: 'text-pink-600',
    },
    {
      title: 'Real Estate & PropTech',
      description: 'Property search portals, CRM lead management for brokers, interactive map viewings, and mortgage calculators.',
      icon: Building2,
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80',
      color: 'text-indigo-600',
    },
  ];

  return (
    <section className="py-20 bg-slate-50/70 relative" id="industries">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Vertical Domain Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Industries We <span className="text-[#0B3D91]">Empower</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-slate-600 leading-relaxed">
            We understand industry-specific regulatory constraints, user habits, and scalability demands across diverse enterprise domains.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <div
                key={idx}
                className="group bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 flex items-center space-x-2 text-white">
                      <div className="w-8 h-8 rounded-lg bg-white/95 backdrop-blur-sm flex items-center justify-center text-slate-900 shadow-sm">
                        <Icon className={`w-4 h-4 ${ind.color}`} />
                      </div>
                      <span className="font-bold text-xs">{ind.title}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                      {ind.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-0">
                  <div className="pt-2.5 border-t border-slate-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center text-xs font-bold text-[#0B3D91] group-hover:text-[#EF4444] transition-colors"
                    >
                      <span>Explore Domain</span>
                      <ArrowRight className="ml-1 w-3 h-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

