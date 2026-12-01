import React from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Zap, PhoneCall } from 'lucide-react';
import QuoteForm from '@/components/forms/QuoteForm';

export const metadata = {
  title: 'Get a Free Project Quote - Aarnik Technology',
  description:
    'Request a detailed scope analysis, budget estimate, and project roadmap for your web development, mobile app, or custom software solution.',
};

interface GetAQuotePageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function GetAQuotePage({ searchParams }: GetAQuotePageProps) {
  const { service } = await searchParams;

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-[#EF4444] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <span>Fast 24-Hour Turnaround</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Request an Enterprise <span className="text-[#0B3D91]">Project Quote</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Provide a few key details about your project to receive a transparent cost breakdown, recommended tech architecture, and milestone timeline.
          </p>
        </div>
      </section>

      {/* Main Quote Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Form */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl">
                <QuoteForm initialService={service} />
              </div>
            </div>

            {/* Right Information & Assurances */}
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-6">
                <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-200">
                  What Happens Next?
                </h3>

                <div className="space-y-4 text-sm text-slate-600">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#0B3D91] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Review & Assessment</div>
                      <div className="text-xs text-slate-500 mt-0.5">Our solutions architect reviews your specs.</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-[#EF4444] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Technical Scope Consultation</div>
                      <div className="text-xs text-slate-500 mt-0.5">Quick 15-min call to clarify edge cases.</div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      3
                    </div>
                    <div>
                      <div className="font-bold text-slate-800">Proposal & Fixed Pricing</div>
                      <div className="text-xs text-slate-500 mt-0.5">Detailed breakdown with strict milestone SLAs.</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Callout */}
              <div className="bg-[#0F172A] rounded-2xl p-6 text-white space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#EF4444] flex items-center justify-center">
                  <PhoneCall className="w-5 h-5 text-white" />
                </div>
                <h4 className="text-base font-bold">Prefer Direct Discussion?</h4>
                <p className="text-xs text-slate-300">
                  Call our director of solutions directly to discuss enterprise engagements.
                </p>
                <a
                  href="tel:+919586248516"
                  className="block text-center py-2.5 bg-white text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors"
                >
                  +91 95862 48516
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

