import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy - Aarnik Technology',
  description: 'Privacy policy and data governance practices at Aarnik Technology.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-16 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 mr-1 text-[#0B3D91]" />
            <span>Data Protection Standards</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-slate-500">Last updated: October 2026</p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 space-y-6 text-sm sm:text-base leading-relaxed">
          <p>
            At <strong>Aarnik Technology</strong> (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;), protecting the privacy and confidentiality of your personal and business data is a core commitment. This Privacy Policy outlines how we collect, store, and utilize information gathered through our website{' '}
            <a href="https://www.aarniktechnology.com" className="text-[#0B3D91] underline">
              aarniktechnology.com
            </a>{' '}
            and during client engagements.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">1. Information We Collect</h2>
          <p>
            We collect personal information that you provide voluntarily when requesting a quote, submitting a career application, or contacting us through our website. This includes your name, email address, phone number, company name, and project specifications.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">2. How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>To formulate customized proposals, scope documents, and cost estimates.</li>
            <li>To communicate project updates, milestones, and technical inquiries.</li>
            <li>To evaluate candidate suitability for advertised job openings.</li>
            <li>To protect our web applications against malicious attacks, spam, and unauthorized access.</li>
          </ul>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">3. Non-Disclosure & Data Security</h2>
          <p>
            We implement industry-standard encryption, firewalls, and access controls to safeguard your data. We never sell, lease, or distribute your proprietary project ideas or personal details to third parties.
          </p>

          <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">4. Contact Information</h2>
          <p>
            For any inquiries regarding our privacy standards or data practices, please reach out directly to{' '}
            <a href="mailto:info@aarniktechnology.com" className="text-[#EF4444] font-semibold">
              info@aarniktechnology.com
            </a>{' '}
            or visit our office at K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009.
          </p>
        </div>
      </div>
    </div>
  );
}

