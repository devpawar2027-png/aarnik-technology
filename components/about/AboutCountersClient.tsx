'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Award,
  CheckCircle,
  Users,
  Code,
  GraduationCap,
  Clock,
  Smartphone,
  Presentation,
  Sparkles,
  TrendingUp,
  Smile,
  Briefcase,
  LucideIcon,
} from 'lucide-react';
import type { CounterItem } from '@/lib/management-types';

interface AboutCountersClientProps {
  counters?: CounterItem[];
}

const ICON_MAP: Record<string, LucideIcon> = {
  award: Award,
  checkcircle: CheckCircle,
  users: Users,
  code: Code,
  graduationcap: GraduationCap,
  clock: Clock,
  smartphone: Smartphone,
  presentation: Presentation,
  sparkles: Sparkles,
  trendingup: TrendingUp,
  smile: Smile,
  briefcase: Briefcase,
};

const DEFAULT_COUNTERS: CounterItem[] = [
  { id: 1, name: 'Happy Clients', number: 200, sign: '+', icon: 'Smile' },
  { id: 2, name: 'Projects Completed', number: 2, sign: 'K+', icon: 'CheckCircle' },
  { id: 3, name: 'Team Members', number: 11, sign: '+', icon: 'Users' },
  { id: 4, name: 'Years of Experience', number: 15, sign: '+', icon: 'Award' },
];

export default function AboutCountersClient({ counters }: AboutCountersClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const displayCounters = useMemo(
    () =>
      counters && counters.length >= 4
        ? counters.slice(0, 4)
        : counters && counters.length > 0
        ? counters
        : DEFAULT_COUNTERS,
    [counters]
  );

  const [currentValues, setCurrentValues] = useState<number[]>(
    displayCounters.map(() => 0)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    const duration = 1600; // ms
    let startTime: number | null = null;
    let animId = 0;

    const animate = (time: number) => {
      if (startTime === null) {
        startTime = time;
      }
      const elapsed = Math.max(0, time - startTime);
      const progress = Math.max(0, Math.min(elapsed / duration, 1));
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const nextValues = displayCounters.map((item) =>
        Math.floor(Math.max(0, Number(item.number) || 0) * easedProgress)
      );

      setCurrentValues(nextValues);

      if (progress < 1) {
        animId = requestAnimationFrame(animate);
      } else {
        // Ensure final exact values
        setCurrentValues(displayCounters.map((item) => Math.max(0, Number(item.number) || 0)));
      }
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [hasAnimated, displayCounters]);

  const renderIcon = (iconNameOrSvg: string, index: number) => {
    if (!iconNameOrSvg) {
      const fallbackIcons = [Smile, CheckCircle, Users, Award];
      const Fallback = fallbackIcons[index % fallbackIcons.length];
      return <Fallback className="w-7 h-7 text-[#0B3D91]" />;
    }

    if (iconNameOrSvg.trim().startsWith('<svg')) {
      return (
        <span
          className="w-7 h-7 inline-flex items-center justify-center text-[#0B3D91]"
          dangerouslySetInnerHTML={{ __html: iconNameOrSvg }}
        />
      );
    }

    const cleanKey = iconNameOrSvg.toLowerCase().replace(/[^a-z]/g, '');
    const IconComp = ICON_MAP[cleanKey] || Award;
    return <IconComp className="w-7 h-7 text-[#0B3D91]" />;
  };

  return (
    <div ref={containerRef} className="w-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {displayCounters.map((item, idx) => {
          const value = currentValues[idx] ?? 0;
          return (
            <div
              key={item.id || idx}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="w-14 h-14 rounded-2xl bg-blue-50/80 group-hover:bg-[#0B3D91] transition-colors duration-300 flex items-center justify-center mb-4 text-[#0B3D91] group-hover:text-white shrink-0">
                <div className="group-hover:[&_svg]:text-white transition-colors duration-300">
                  {renderIcon(item.icon, idx)}
                </div>
              </div>

              {/* Number and Sign */}
              <div className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight flex items-baseline justify-center">
                <span>{value}</span>
                <span className="text-[#EF4444] ml-0.5 font-bold">
                  {item.sign || '+'}
                </span>
              </div>

              {/* Counter Label */}
              <div className="mt-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600">
                {item.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
