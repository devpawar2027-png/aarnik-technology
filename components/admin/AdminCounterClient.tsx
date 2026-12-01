'use client';

import React, { useState } from 'react';
import type { CounterItem } from '@/lib/management-types';
import { CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

interface Props {
  initialCounters: CounterItem[];
}

export default function AdminCounterClient({ initialCounters }: Props) {
  const [counters, setCounters] = useState<CounterItem[]>(initialCounters);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleFieldChange = (index: number, field: keyof CounterItem, value: any) => {
    setCounters((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/admin/settings/counter', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(counters),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: 'Counter metrics updated successfully!', type: 'success' });
        setCounters(data.data);
      } else {
        setMessage({ text: data.error || 'Failed to update counters', type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: err.message || 'Network error occurred', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Edit Counter</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage live corporate statistics, experience counter, delivered projects, and satisfaction numbers.
          </p>
        </div>
      </div>

      {message && (
        <div
          className={`p-3 rounded-lg flex items-center text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mr-2 flex-shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0 text-rose-600" />
          )}
          {message.text}
        </div>
      )}

      {/* Form Matching Screenshot 3: 8 Counter Rows */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="space-y-3">
          {counters.map((item, idx) => (
            <div key={item.id || idx} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                  Counter Name {idx + 1}
                </label>
                <input
                  type="text"
                  value={item.name}
                  onChange={(e) => handleFieldChange(idx, 'name', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="Counter Name"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Number</label>
                <input
                  type="number"
                  value={item.number}
                  onChange={(e) => handleFieldChange(idx, 'number', Number(e.target.value))}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="0"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Sign</label>
                <input
                  type="text"
                  value={item.sign}
                  onChange={(e) => handleFieldChange(idx, 'sign', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="+"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Icon / SVG</label>
                <input
                  type="text"
                  value={item.icon}
                  onChange={(e) => handleFieldChange(idx, 'icon', e.target.value)}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  placeholder="Award"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Update Button */}
        <div className="pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm transition-colors flex items-center disabled:opacity-50"
          >
            {saving ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Updating...
              </>
            ) : (
              'Update'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
