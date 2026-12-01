import React from 'react';
import TechStackSection from '@/components/homepage/TechStackSection';
import { getTechnologies } from '@/lib/db';
import Link from 'next/link';
import { ArrowRight, Cpu, Layers, ShieldCheck, Zap } from 'lucide-react';

export const metadata = {
  title: 'Technologies We Work With - Aarnik Technology',
  description:
    'Comprehensive showcase of technologies, languages, frameworks, databases, and cloud infrastructure engineered at Aarnik Technology.',
};

export default async function TechnologiesPage() {
  const technologies = await getTechnologies();

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span>Engineering Stack</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Enterprise <span className="text-[#0B3D91]">Technology Stack</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            We specialize in contemporary, battle-tested programming languages, frontend frameworks, backend runtimes, and distributed databases.
          </p>
        </div>
      </section>

      {/* Interactive Tech Component */}
      <TechStackSection technologies={technologies} />

      {/* Architectural Philosophy Section */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900">
              Our Architectural <span className="text-[#0B3D91]">Principles</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              Every system we engineer follows stringent architectural benchmarks to ensure high performance, security, and developer ergonomics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B3D91] flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Speed & Latency Optimization</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sub-second time-to-first-byte (TTFB), edge CDN caching, and server-side rendering ensure rapid responses under high concurrent traffic.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-[#EF4444] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Zero-Trust Security Hardening</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Database encryption at rest, HTTPS/TLS 1.3 in transit, parameterized SQL queries, and role-based access control protecting every endpoint.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Horizontal Cloud Scalability</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Stateless backend services containerized on Docker, automated serverless auto-scaling, and read-replica database architectures.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

