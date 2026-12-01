import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, Lock } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy - Aarnik Technology',
  description:
    'Our privacy policy explains how Aarnik Technology collects, uses, and safeguards information gathered through our website and enterprise service inquiries.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Lock className="w-3.5 h-3.5 text-[#EF4444]" />
            <span>Data Protection Standards</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Privacy <span className="text-[#0B3D91]">Policy</span>
          </h1>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Last updated: November 2026. This policy details our commitment to data transparency, user confidentiality, and regulatory compliance.
          </p>
        </div>
      </section>

      {/* Main Legal Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-8">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">1. Information We Collect</h2>
              <p>
                Aarnik Technology Pvt. Ltd. (&ldquo;Aarnik&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) collects information you provide directly through our contact forms, quote request calculators, internship applications, and job inquiries. This includes your name, email address, phone number, company name, project specifications, and resumes.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">2. How We Use Collected Information</h2>
              <p>
                We use collected information exclusively to:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Prepare and deliver detailed project quotes, architectural estimates, and proposals.</li>
                <li>Process internship and job applications submitted to our careers portal.</li>
                <li>Communicate regarding ongoing software development sprints and customer support.</li>
                <li>Fulfill regulatory and legal requirements applicable under Indian and international law.</li>
              </ul>
              <p className="mt-2 font-medium text-slate-800">
                We never sell, rent, or trade your personal or business data to third-party advertisers.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">3. Non-Disclosure &amp; Confidentiality</h2>
              <p>
                All proprietary client documentation, project briefs, database schemas, and intellectual property shared with Aarnik Technology are strictly protected under mutual Non-Disclosure Agreements (NDAs). Our engineers and contractors are bound by legally enforceable confidentiality terms.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">4. Data Security &amp; Encryption</h2>
              <p>
                We utilize industry-standard cryptographic protocols including SSL/TLS 1.3 encryption in transit and AES-256 encryption at rest. Internal access to databases and candidate records is strictly gated by role-based permissions and multi-factor authentication.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">5. Contact Our Data Protection Officer</h2>
              <p>
                If you have inquiries regarding this Privacy Policy or wish to request the deletion or correction of your submitted data, please contact us at:
              </p>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 space-y-1 mt-3">
                <p><strong>Aarnik Technology Pvt. Ltd.</strong></p>
                <p>Email: <a href="mailto:info@aarniktechnology.com" className="text-[#0B3D91] underline">info@aarniktechnology.com</a></p>
                <p>Phone: +91 95862 48516</p>
                <p>Address: Navrangpura, Ahmedabad, Gujarat, India - 380009</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

