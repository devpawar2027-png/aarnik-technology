import React from 'react';
import Link from 'next/link';
import { ShieldCheck, FileText } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service - Aarnik Technology',
  description:
    'Review the terms of service governing software development, digital consulting, internship programs, and intellectual property at Aarnik Technology.',
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <FileText className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Service Agreement</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Terms of <span className="text-[#0B3D91]">Service</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Last updated: November 2026. These terms govern the use of Aarnik Technology services, digital products, and training courses.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">1. Acceptance of Terms</h2>
              <p>
                By accessing our website, requesting project quotations, hiring engineering talent, or enrolling in our internship training programs, you agree to comply with and be legally bound by these Terms of Service.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">2. Software Development &amp; Deliverables</h2>
              <p>
                All client development projects are executed under mutually countersigned Statements of Work (SOWs) specifying technical architecture, milestone schedules, acceptance criteria, and payment terms. Source code ownership is transferred to the client upon full payment of the agreed project fees.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">3. Internship &amp; Educational Programs</h2>
              <p>
                Aarnik Technology provides practical industry internship and live project training to selected candidates. Certificates of completion are issued strictly upon successful milestone submission, code reviews, and meeting minimum attendance criteria.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">4. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable Indian law, Aarnik Technology shall not be liable for any indirect, punitive, or consequential damages resulting from third-party hosting downtimes, cyber incidents beyond reasonable engineering precautions, or unauthorized modifications made by client staff.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">5. Governing Law &amp; Jurisdiction</h2>
              <p>
                These terms are governed by the laws of India. Any legal dispute arising out of or related to our services shall be subject to the exclusive jurisdiction of the competent courts in Ahmedabad, Gujarat.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

