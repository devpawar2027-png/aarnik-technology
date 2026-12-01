'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TestimonialData } from '@/lib/types';

interface TestimonialSectionProps {
  testimonials: TestimonialData[];
}

export default function TestimonialSection({ testimonials }: TestimonialSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? testimonials.length - 1 : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx === testimonials.length - 1 ? 0 : prevIdx + 1));
  };

  if (!testimonials || testimonials.length === 0) return null;

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-white relative overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <span>Verified Client Feedback</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our <span className="text-[#0B3D91]">Clients Say</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Real feedback from visionary founders, corporate leaders, and tech teams who trust Aarnik Technology with their digital future.
          </p>
        </div>

        {/* Featured Testimonial Card */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-slate-50 via-white to-blue-50/40 rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl relative">
          <Quote className="absolute top-6 right-8 w-16 h-16 text-blue-100 pointer-events-none" />

          <div className="relative z-10 flex flex-col justify-between">
            {/* Rating Stars */}
            <div className="flex items-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < current.rating
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-200'
                  }`}
                />
              ))}
              <span className="ml-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                5.0 Verified Review
              </span>
            </div>

            {/* Testimonial Quote */}
            <p className="text-lg sm:text-xl text-slate-800 leading-relaxed font-medium italic mb-8">
              &quot;{current.review}&quot;
            </p>

            {/* Client Profile & Slider Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-slate-200">
              <div className="flex items-center space-x-4">
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-slate-200 border-2 border-white shadow-md">
                  {current.avatarUrl ? (
                    <Image
                      src={current.avatarUrl}
                      alt={current.clientName}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-bold text-lg text-[#0B3D91] bg-blue-100">
                      {current.clientName.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{current.clientName}</h4>
                  <p className="text-xs text-slate-500">
                    {current.designation} &bull;{' '}
                    <span className="font-semibold text-[#0B3D91]">{current.companyName}</span>
                  </p>
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center space-x-3 self-end sm:self-auto">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#0B3D91] hover:text-white hover:border-[#0B3D91] flex items-center justify-center text-slate-700 transition-colors shadow-sm"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="text-xs font-semibold text-slate-500">
                  {currentIndex + 1} / {testimonials.length}
                </div>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-full border border-slate-300 bg-white hover:bg-[#0B3D91] hover:text-white hover:border-[#0B3D91] flex items-center justify-center text-slate-700 transition-colors shadow-sm"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

