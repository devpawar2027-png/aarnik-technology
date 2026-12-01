'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, X, BookOpen, FileCode, CheckCircle, ExternalLink } from 'lucide-react';

export default function FreeLearningSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-extrabold text-[#E31C25] uppercase tracking-wider bg-red-100/70 px-3 py-1 rounded-full border border-red-200">
            KNOWLEDGE BASE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Explore Free Learning Resources
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Discover useful learning resources and video tutorials to strengthen your understanding of programming and technology concepts.
          </p>
        </div>

        {/* Video Feature & Companion Resources Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-md">
          {/* Featured Video Thumbnail Card (7 cols) */}
          <div className="lg:col-span-7">
            <div
              onClick={() => setIsVideoOpen(true)}
              className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden bg-slate-900 group cursor-pointer shadow-lg"
            >
              <Image
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80"
                alt="Modern Full Stack Engineering Roadmap"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

              {/* Pulsing Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <div className="absolute w-20 h-20 rounded-full bg-[#E31C25]/40 animate-ping" />
                  <div className="w-16 h-16 rounded-full bg-[#E31C25] text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 ml-1 fill-white" />
                  </div>
                </div>
              </div>

              {/* Video Title Overlay */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-blue-600/90 text-white inline-block mb-2 backdrop-blur-xs">
                  Featured Masterclass
                </span>
                <h3 className="text-lg sm:text-xl font-bold leading-snug drop-shadow-sm">
                  Full Stack Architecture &amp; Production API Design
                </h3>
                <p className="text-xs text-slate-300 mt-1 line-clamp-1">
                  Watch our senior software architect break down modern component lifecycles, database transactions, and clean code practices.
                </p>
              </div>
            </div>
          </div>

          {/* Companion Resources (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Curated Self-Study Guides
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Download free engineering roadmaps, interview checklists, and project blueprints created by the Aarnik technical team.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-blue-50/50 hover:border-blue-200 transition-all flex items-start space-x-3">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#0B3D91] flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">2026 Full Stack Developer Roadmap</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Step-by-step visual guide from HTML to Next.js, Microservices, and Cloud.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-red-50/50 hover:border-red-200 transition-all flex items-start space-x-3">
                <div className="w-9 h-9 rounded-lg bg-red-100 text-[#E31C25] flex items-center justify-center shrink-0 mt-0.5">
                  <FileCode className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Git &amp; GitHub Branching Cheat Sheet</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Production Git commands, rebase strategies, and merge conflict resolution.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-emerald-50/50 hover:border-emerald-200 transition-all flex items-start space-x-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">50 High-Frequency Coding Interview Problems</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Algorithms, data structures, and system design patterns for technical interviews.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-[#0B3D91] hover:bg-[#082965] text-white text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 mr-2 fill-white" />
              <span>Watch Video Masterclass</span>
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsVideoOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0B1528] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 flex items-center justify-between border-b border-slate-800 text-white">
              <span className="font-bold text-sm">Full Stack Architecture Video Masterclass</span>
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close video"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Aarnik Technology Free Learning Masterclass"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="p-4 bg-[#08101E] text-slate-300 text-xs">
              Demonstration tutorial from Aarnik Technology Software Academy. Enroll in the full course for dedicated mentorship and live project access.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

