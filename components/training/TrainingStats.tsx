'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Calendar, GraduationCap, Briefcase, Video } from 'lucide-react';

interface TrainingStatsProps {
  stats?: {
    yearsExperience: number;
    studentsTrained: number;
    professionalsTrained: number;
    workshopsWebinars: number;
  };
}

export default function TrainingStats({
  stats = {
    yearsExperience: 8,
    studentsTrained: 1250,
    professionalsTrained: 480,
    workshopsWebinars: 95,
  },
}: TrainingStatsProps) {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState({
    years: 0,
    students: 0,
    professionals: 0,
    workshops: 0,
  });

  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          const duration = 1600; // 1.6s
          const steps = 40;
          const intervalTime = duration / steps;
          let currentStep = 0;

          const timer = setInterval(() => {
            currentStep++;
            const progress = currentStep / steps;
            // easeOutQuad
            const ease = 1 - (1 - progress) * (1 - progress);

            setCounts({
              years: Math.floor(ease * stats.yearsExperience),
              students: Math.floor(ease * stats.studentsTrained),
              professionals: Math.floor(ease * stats.professionalsTrained),
              workshops: Math.floor(ease * stats.workshopsWebinars),
            });

            if (currentStep >= steps) {
              clearInterval(timer);
              setCounts({
                years: stats.yearsExperience,
                students: stats.studentsTrained,
                professionals: stats.professionalsTrained,
                workshops: stats.workshopsWebinars,
              });
            }
          }, intervalTime);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated, stats]);

  const STATS_CARDS = [
    {
      label: 'Years of Experience',
      value: counts.years,
      suffix: '+',
      icon: Calendar,
      color: 'bg-blue-500/10 text-[#0B3D91]',
      desc: 'Proven excellence in software development & training',
    },
    {
      label: 'Students Trained',
      value: counts.students.toLocaleString(),
      suffix: '+',
      icon: GraduationCap,
      color: 'bg-red-500/10 text-[#E31C25]',
      desc: 'Graduates empowered with production coding skills',
    },
    {
      label: 'Professionals Trained',
      value: counts.professionals.toLocaleString(),
      suffix: '+',
      icon: Briefcase,
      color: 'bg-emerald-500/10 text-emerald-600',
      desc: 'Working developers upskilled in advanced frameworks',
    },
    {
      label: 'Workshops & Webinars',
      value: counts.workshops,
      suffix: '+',
      icon: Video,
      color: 'bg-purple-500/10 text-purple-600',
      desc: 'Hands-on tech sessions hosted across universities',
    },
  ];

  return (
    <section ref={sectionRef} className="py-14 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_CARDS.map((st, i) => {
            const Icon = st.icon;
            return (
              <div
                key={i}
                className="bg-slate-50/70 p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${st.color}`}>
                    <Icon className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                    {st.value}
                    <span className="text-[#E31C25]">{st.suffix}</span>
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900 mb-1">{st.label}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">{st.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

