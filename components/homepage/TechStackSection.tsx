'use client';

import React, { useState } from 'react';
import {
  Code2,
  Boxes,
  Server,
  FileCode,
  Cpu,
  Terminal,
  Smartphone,
  Database,
  Cloud,
  Zap,
  Layout,
  Sparkles,
  Wind,
  Check
} from 'lucide-react';
import { TechnologyData } from '@/lib/types';

interface TechStackSectionProps {
  technologies: TechnologyData[];
}

const iconMapping: Record<string, React.ElementType> = {
  Code2,
  Boxes,
  Server,
  FileCode,
  Cpu,
  Terminal,
  Smartphone,
  Database,
  Cloud,
  Zap,
  Layout,
  Sparkles,
  Wind,
};

export default function TechStackSection({ technologies }: TechStackSectionProps) {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Database', 'Cloud & DevOps'];

  const filteredTechnologies =
    activeTab === 'All'
      ? technologies
      : technologies.filter(
          (t) => t.category.toLowerCase() === activeTab.toLowerCase()
        );

  return (
    <section className="py-20 bg-[#EFF6FF]/60" id="technologies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-blue-100/80 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <span>Modern Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Technologies <span className="text-[#0B3D91]">We Work With</span>
          </h2>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            We leverage industry-proven, high-velocity frameworks and cloud infrastructure to ensure your applications are robust, future-proof, and effortlessly scalable.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === cat
                  ? 'bg-[#0B3D91] text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-5">
          {filteredTechnologies.map((tech) => {
            const IconComponent = iconMapping[tech.icon] || Code2;
            return (
              <div
                key={tech.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-200 flex items-center space-x-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 text-[#0B3D91] group-hover:bg-[#EF4444] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors truncate">
                    {tech.name}
                  </h3>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {tech.category}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Engineering Highlights */}
        <div className="mt-14 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Modern Architecture</div>
                <div className="text-xs text-slate-500">Microservices, SSR & Serverless</div>
              </div>
            </div>
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-[#0B3D91] flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">High Security Standards</div>
                <div className="text-xs text-slate-500">OWASP Top 10 hardening & encryption</div>
              </div>
            </div>
            <div className="flex items-center space-x-3.5">
              <div className="w-9 h-9 rounded-full bg-red-100 text-[#EF4444] flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Continuous Integration</div>
                <div className="text-xs text-slate-500">Automated testing & zero-downtime CD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

