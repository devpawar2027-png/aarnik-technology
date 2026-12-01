import React from 'react';
import PortfolioSection from '@/components/homepage/PortfolioSection';
import { getProjects } from '@/lib/db';

export const metadata = {
  title: 'Our Portfolio & Case Studies - Aarnik Technology',
  description:
    'Explore featured projects and enterprise systems delivered by Aarnik Technology across web apps, mobile apps, custom software, and ecommerce.',
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span>Delivered Works</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Client Projects & <span className="text-[#0B3D91]">Case Studies</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            A showcase of digital products, enterprise platforms, and bespoke software engineered for scalable performance and high business impact.
          </p>
        </div>
      </section>

      {/* Main Portfolio Interactive Section */}
      <PortfolioSection projects={projects} />
    </div>
  );
}

