import React from 'react';
import { getJobOpenings } from '@/lib/db';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: 'Careers Manager - Aarnik Admin',
};

export default async function AdminCareersPage() {
  const jobs = await getJobOpenings();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Job Openings & Roles ({jobs.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage job requirements, titles, experience criteria, and active positions.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="p-4 font-bold">Position Title</th>
                <th className="p-4 font-bold">Department</th>
                <th className="p-4 font-bold">Location</th>
                <th className="p-4 font-bold">Experience</th>
                <th className="p-4 font-bold">Type</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-900">
                    <div>{job.title}</div>
                    <div className="text-[11px] text-slate-400 font-mono">/careers/{job.slug}</div>
                  </td>
                  <td className="p-4 font-semibold text-[#0B3D91]">{job.department}</td>
                  <td className="p-4 text-slate-500">{job.location}</td>
                  <td className="p-4 text-slate-600">{job.experienceLevel}</td>
                  <td className="p-4">{job.type}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      Active
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      href={`/careers/${job.slug}`}
                      target="_blank"
                      className="p-1.5 text-slate-400 hover:text-[#0B3D91] transition-colors inline-block"
                      title="View Job"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

