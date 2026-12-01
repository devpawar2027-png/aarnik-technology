import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions - Aarnik Technology',
  description: 'Terms and conditions governing our engineering services and website usage.',
};

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms & Conditions
          </h1>
          <p className="mt-2 text-xs text-slate-500">Effective Date: October 2026</p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            Welcome to <strong>Aarnik Technology</strong>. By accessing our website or engaging our software engineering services, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">1. Scope of Services</h2>
          <p>
            Aarnik Technology provides professional website development, mobile application engineering, custom software development, UI/UX design, and digital marketing consulting services as mutually defined in signed Statement of Work (SOW) documents.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">2. Intellectual Property Rights</h2>
          <p>
            Upon receipt of full payment for contracted services, all custom source code, design assets, and database architectures created specifically for the client become the exclusive intellectual property of the client, unless specified otherwise in writing.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">3. Payment & Milestone Schedules</h2>
          <p>
            All development projects follow phased milestone schedules. Invoices are issued upon verifiable completion of agreed sprint milestones.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">4. Governing Law</h2>
          <p>
            These terms are governed and construed in accordance with the laws of India, under the jurisdiction of the competent courts in Ahmedabad, Gujarat.
          </p>
        </div>
      </div>
    </div>
  );
}

