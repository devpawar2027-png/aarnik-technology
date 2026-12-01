'use client';

import React, { useState, useEffect } from 'react';
import { Users2, Briefcase, Award, Sparkles, Building, CheckCircle2 } from 'lucide-react';
import { CompanyInfoData } from '@/lib/types';
import type { CounterItem } from '@/lib/management-types';

interface StatsSectionProps {
  companyInfo?: CompanyInfoData;
  customCounters?: CounterItem[];
}

function Counter({ end, duration = 1500 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 25);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 25);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count}</span>;
}

export default function StatsSection({ companyInfo, customCounters }: StatsSectionProps) {
  // If admin configured counters exist in database, map the top 4
  const stats =
    customCounters && customCounters.length >= 4
      ? customCounters.slice(0, 4).map((c, i) => {
          const accents = [
            { bg: 'bg-blue-50 text-[#0B3D91]', border: 'border-blue-200', icon: Users2 },
            { bg: 'bg-red-50 text-[#EF4444]', border: 'border-red-200', icon: Briefcase },
            { bg: 'bg-emerald-50 text-emerald-600', border: 'border-emerald-200', icon: Sparkles },
            { bg: 'bg-purple-50 text-purple-600', border: 'border-purple-200', icon: Award },
          ];
          const acc = accents[i % accents.length];
          return {
            label: c.name,
            value: c.number,
            suffix: c.sign || '+',
            icon: acc.icon,
            accent: acc.bg,
            border: acc.border,
          };
        })
      : [
          {
            label: 'Happy Global Clients',
            value: companyInfo?.happyClients || 180,
            suffix: '+',
            icon: Users2,
            accent: 'bg-blue-50 text-[#0B3D91]',
            border: 'border-blue-200',
          },
          {
            label: 'Projects Delivered',
            value: companyInfo?.projectsDelivered || 250,
            suffix: '+',
            icon: Briefcase,
            accent: 'bg-red-50 text-[#EF4444]',
            border: 'border-red-200',
          },
          {
            label: 'Senior Tech Experts',
            value: 45,
            suffix: '+',
            icon: Sparkles,
            accent: 'bg-emerald-50 text-emerald-600',
            border: 'border-emerald-200',
          },
          {
            label: 'Years of Experience',
            value: companyInfo?.yearsExperience || 8,
            suffix: '+',
            icon: Award,
            accent: 'bg-purple-50 text-purple-600',
            border: 'border-purple-200',
          },
        ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.accent}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                    Verified
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight flex items-baseline">
                    <Counter end={s.value} />
                    <span className="text-[#EF4444] ml-1">{s.suffix}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                    {s.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
