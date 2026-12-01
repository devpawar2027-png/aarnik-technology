import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Sparkles,
  Coffee,
  Code,
  Award,
  Smile,
  Zap,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const metadata = {
  title: 'Life @ Aarnik Technology - Culture, Hackathons & Celebrations',
  description:
    'Experience the vibrant culture, learning hackathons, festival celebrations, and engineering camaraderie at Aarnik Technology in Ahmedabad.',
};

export default function LifeAtAarnikPage() {
  const highlights = [
    {
      icon: Code,
      title: 'Bi-Monthly Innovation Hackathons',
      desc: 'Engineers get dedicated hack-days to build AI prototypes, experiment with emerging frameworks, and pitch internal SaaS tools.',
    },
    {
      icon: Coffee,
      title: 'Vibrant & Open Work Culture',
      desc: 'Zero-hierarchy environment where fresh interns can brainstorm architecture and design directly with lead developers and founders.',
    },
    {
      icon: Smile,
      title: 'Festive Celebrations & Annual Retreats',
      desc: 'From grand Diwali and Navratri celebrations to team excursions and sports leagues, we believe in celebrating our journey together.',
    },
    {
      icon: Zap,
      title: 'Continuous Learning & Upskilling',
      desc: 'Full company reimbursement for cloud certifications (AWS, GCP), technical book allowances, and attendance at international dev summits.',
    },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-red-100 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Heart className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>People, Culture &amp; Innovation</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Life @ <span className="text-[#0B3D91]">Aarnik Technology</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Where passionate engineers do their life&apos;s best work, develop lasting friendships, and build products that redefine industries.
          </p>
        </div>
      </section>

      {/* Culture Pillars */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-red-200 hover:shadow-lg transition-all space-y-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-red-50 text-[#EF4444] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Gallery Grid */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Moments of Passion, Teamwork &amp; Joy
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Snapshots from our team hackathons, collaborative sprint planning, and festival celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                alt="Team Collaboration"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
                alt="Hackathon Presentation"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80"
                alt="Engineering Workshop"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/careers"
              className="inline-flex items-center space-x-2 bg-[#0B3D91] hover:bg-[#082b68] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-md transition-all"
            >
              <span>Explore Careers at Aarnik</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

