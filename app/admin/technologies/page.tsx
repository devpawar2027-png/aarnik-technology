import React from 'react';
import { getTechnologies } from '@/lib/db';

export const metadata = {
  title: 'Technologies Manager - Aarnik Admin',
};

export default async function AdminTechnologiesPage() {
  const technologies = await getTechnologies();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">
          Technologies Showcase ({technologies.length})
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage featured frontend, backend, database, mobile, and cloud frameworks.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {technologies.map((t) => (
          <div
            key={t.id}
            className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between"
          >
            <div>
              <h3 className="font-bold text-slate-900 text-sm">{t.name}</h3>
              <p className="text-xs text-slate-500">{t.category}</p>
              {t.description && (
                <p className="text-[11px] text-slate-400 mt-1">{t.description}</p>
              )}
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
              Active
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

