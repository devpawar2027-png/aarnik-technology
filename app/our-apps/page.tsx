import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getOurAppsAdmin } from '@/lib/management-service-phase2';
import { Smartphone, Download, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Our Apps & Mobile Products - Aarnik Technology',
  description:
    'Download enterprise and consumer mobile applications designed and engineered by Aarnik Technology on Google Play Store and Apple App Store.',
};

export default async function OurAppsPage() {
  const apps = await getOurAppsAdmin().catch(() => []);
  const activeApps = apps.filter((a) => a.status === 'Active');

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile Engineering</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Mobile <span className="text-[#0B3D91]">Applications</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            High-performance iOS and Android applications crafted for scale, smooth animations, and top user retention.
          </p>
        </div>
      </section>

      {/* Apps Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-black text-xl shadow-md shrink-0">
                    {app.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{app.name}</h3>
                    <span className="text-[11px] font-semibold text-blue-600">{app.category || 'Mobile Utility'}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {app.shortDescription || app.fullDescription || 'Engineered by Aarnik Technology for modern smartphone ecosystems.'}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-3">
                {app.playStoreUrl ? (
                  <a
                    href={app.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-3 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Google Play</span>
                  </a>
                ) : null}

                {app.appStoreUrl ? (
                  <a
                    href={app.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>App Store</span>
                  </a>
                ) : null}

                {!app.playStoreUrl && !app.appStoreUrl && (
                  <Link
                    href="/contact"
                    className="w-full text-center px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Inquire Product Access
                  </Link>
                )}
              </div>
            </div>
          ))}

          {activeApps.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 text-sm">
              No apps published yet. Check back soon!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
