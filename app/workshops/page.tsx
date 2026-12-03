import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getWorkshopsAdmin } from '@/lib/management-service-phase2';
import { Calendar, MapPin, Users, Presentation, ArrowRight } from 'lucide-react';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Technical Workshops & Training Seminars - Aarnik Technology',
  description:
    'Join hands-on software development workshops, cloud seminars, and university masterclasses hosted by Aarnik Technology engineers in Ahmedabad.',
};

export default async function WorkshopsPage() {
  const workshops = await getWorkshopsAdmin().catch(() => []);
  const activeWorkshops = workshops.filter((w) => w.status === 'Active');

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#EFF6FF] to-white py-16 lg:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Presentation className="w-3.5 h-3.5" />
            <span>Developer Empowerment</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Technical <span className="text-[#0B3D91]">Workshops & Seminars</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Practical, live-code workshops for engineering colleges, startup teams, and developers across Next.js, Python, Flutter, and Cloud DevOps.
          </p>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeWorkshops.map((w) => (
            <div
              key={w.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-16/9 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={w.featuredImage || w.images?.[0]?.url || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80'}
                    alt={w.title}
                    fill
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                    {w.type || w.institute || 'Computer Engineering'}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    {w.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                    {w.description || 'Hands-on live engineering workshop covering modern architecture patterns and deployment best practices.'}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>{w.date || 'Scheduled Batch'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-3.5 h-3.5 text-[#EF4444]" />
                      <span>{w.venue || 'Ahmedabad, Gujarat'}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-3.5 h-3.5 text-emerald-600" />
                      <span>50+ Attendees</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors"
                >
                  <span>Request Workshop for College</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}

          {activeWorkshops.length === 0 && (
            <div className="col-span-full py-16 text-center text-slate-400 text-sm">
              No public workshops listed at this moment. Inquire for campus sessions!
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
