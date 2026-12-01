import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageSquare, Sparkles } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-20 bg-[#0F172A] relative overflow-hidden text-white">
      {/* Decorative Brand Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Subtle Tag */}
          <div className="inline-flex items-center space-x-2 bg-slate-800 border border-slate-700 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-300">
            <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Ready for Digital Transformation?</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Let&apos;s Build Something{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-red-400">
              Great Together
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind or need an experienced technical partner to scale your engineering team? Let&apos;s turn your vision into high-impact digital reality.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-[#EF4444] hover:bg-[#DC2626] rounded-xl shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-200"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-all duration-200"
            >
              <MessageSquare className="mr-2 w-5 h-5 text-blue-400" />
              <span>Contact Us</span>
            </Link>
          </div>

          {/* Direct Support Note */}
          <div className="pt-8 text-xs text-slate-400">
            <span>Direct helpline: </span>
            <a
              href="tel:+919586248516"
              className="text-white font-semibold hover:text-[#EF4444] transition-colors"
            >
              +91 95862 48516
            </a>
            <span className="mx-2">&bull;</span>
            <span>Email: </span>
            <a
              href="mailto:info@aarniktechnology.com"
              className="text-white font-semibold hover:text-[#EF4444] transition-colors"
            >
              info@aarniktechnology.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

