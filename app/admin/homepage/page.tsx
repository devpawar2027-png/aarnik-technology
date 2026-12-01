import React from 'react';
import { getHomepageContent, getCompanyInformation } from '@/lib/db';
import { Save, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Homepage Editor - Aarnik Admin',
};

export default async function AdminHomepageEditorPage() {
  const [homepage, company] = await Promise.all([
    getHomepageContent(),
    getCompanyInformation(),
  ]);

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Homepage Content Editor
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Customize hero section headings, subtext, call-to-actions, and statistics in real-time.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <h2 className="text-base font-bold text-slate-900 pb-3 border-b border-slate-100 flex items-center">
          <Sparkles className="w-4 h-4 text-[#EF4444] mr-2" />
          Hero Section Configuration
        </h2>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Hero Badge Text
          </label>
          <input
            type="text"
            defaultValue={homepage.heroBadge}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Hero Main Headline
          </label>
          <input
            type="text"
            defaultValue={homepage.heroHeading}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
            Hero Supporting Subheading
          </label>
          <textarea
            rows={3}
            defaultValue={homepage.heroSubheading}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Primary CTA Text
            </label>
            <input
              type="text"
              defaultValue={homepage.heroCtaText}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Secondary CTA Text
            </label>
            <input
              type="text"
              defaultValue={homepage.heroSecondaryCtaText}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <h2 className="text-base font-bold text-slate-900 pt-4 pb-3 border-b border-slate-100">
          Live Company Statistics
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Projects Delivered
            </label>
            <input
              type="number"
              defaultValue={company.projectsDelivered}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Happy Clients
            </label>
            <input
              type="number"
              defaultValue={company.happyClients}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Years Experience
            </label>
            <input
              type="number"
              defaultValue={company.yearsExperience}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="button"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold shadow-md transition-all"
          >
            <Save className="w-4 h-4 mr-2" />
            <span>Save Homepage Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}

