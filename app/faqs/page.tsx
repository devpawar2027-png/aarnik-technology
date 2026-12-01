import React from 'react';
import { getGlobalFAQsAdmin } from '@/lib/management-service-phase2';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: "Frequently Asked Questions - FAQ's | Aarnik Technology",
  description:
    'Find answers to common questions about Aarnik Technology software development, pricing models, project delivery, tech stack, and internships.',
};

export default async function FAQsPage() {
  const faqs = await getGlobalFAQsAdmin().catch(() => []);
  const activeFAQs = faqs.filter((f) => f.status === 'Active');

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Clear Answers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-[#0B3D91]">Questions</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Everything you need to know about our engineering process, intellectual property rights, dedicated SLAs, and technology offerings.
          </p>
        </div>
      </section>

      {/* FAQs List */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {activeFAQs.map((faq) => (
          <details
            key={faq.id}
            className="group bg-slate-50 rounded-2xl border border-slate-200 p-6 transition-all [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex items-center justify-between cursor-pointer font-bold text-sm sm:text-base text-slate-900 list-none">
              <span className="flex items-center space-x-2">
                <span className="text-blue-600">Q.</span>
                <span>{faq.question}</span>
              </span>
              <ChevronDown className="w-4 h-4 text-slate-400 group-open:rotate-180 transition-transform shrink-0" />
            </summary>
            <div className="mt-4 pt-4 border-t border-slate-200/80 text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
              {faq.answer}
            </div>
          </details>
        ))}

        {activeFAQs.length === 0 && (
          <div className="py-16 text-center text-slate-400 text-sm">
            No FAQs published yet.
          </div>
        )}
      </section>
    </div>
  );
}
