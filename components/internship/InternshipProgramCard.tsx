'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award } from 'lucide-react';
import type { InternshipData } from '@/lib/types';

interface InternshipProgramCardProps {
  internship: InternshipData;
}

export default function InternshipProgramCard({ internship }: InternshipProgramCardProps) {
  const isStockImg = (url?: string | null) => !url || url.includes('photo-1522071820081-009f0129c71c');

  const cardImage =
    (!isStockImg(internship.thumbnail) ? internship.thumbnail : null) ||
    (!isStockImg(internship.image) ? internship.image : null) ||
    (!isStockImg(internship.banner) ? internship.banner : null) ||
    internship.thumbnail ||
    internship.image ||
    internship.banner ||
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80';

  const isCertified = Boolean(
    internship.certificateDetails &&
    internship.certificateDetails.trim() !== '' &&
    !internship.certificateDetails.toLowerCase().includes('no certificate')
  );

  const href = `/internship/${internship.slug}`;

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5 cursor-pointer">
      <Link href={href} className="absolute inset-0 z-10" aria-label={internship.title}>
        <span className="sr-only">Explore {internship.title}</span>
      </Link>

      <div>
        {/* Promotional Banner Image (Aspect ~1.9:1, approx 140px height) */}
        <div className="relative aspect-[16/9] w-full bg-slate-100 overflow-hidden rounded-t-2xl">
          <Image
            src={cardImage}
            alt={internship.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Certified Badge (Upper Right Corner of Image) */}
          {isCertified && (
            <div className="absolute top-2.5 right-2.5 z-20 inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-slate-100 shadow-sm text-[11px] font-bold text-[#0B3D91] pointer-events-none select-none">
              <Award className="w-3.5 h-3.5 text-[#DC2626] fill-[#DC2626]/10" />
              <span>Certified</span>
            </div>
          )}
        </div>

        {/* Card Content (Title) */}
        <div className="p-4 sm:p-5 pb-0">
          <h3 className="text-[15px] sm:text-[16px] font-semibold text-[#0B3D91] group-hover:text-[#DC2626] transition-colors leading-snug line-clamp-2 min-h-[44px]">
            {internship.title}
          </h3>
        </div>
      </div>

      {/* Thin Horizontal Separator & Action Row */}
      <div className="p-4 sm:p-5 pt-0">
        <div className="w-full h-px bg-slate-100 my-3.5" />

        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-[#DC2626] group-hover:text-[#B91C1C] transition-colors">
            Explore Program
          </span>

          <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center transition-all duration-300 group-hover:bg-[#DC2626] group-hover:text-white group-hover:translate-x-0.5 shadow-sm shrink-0">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
