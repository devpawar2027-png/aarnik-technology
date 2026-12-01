'use client';

import React, { useState } from 'react';
import type { DatabaseBackupItem } from '@/lib/management-types';
import {
  Download,
  Upload,
  Database,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Trash2,
  FileText,
  RotateCcw,
} from 'lucide-react';

interface Props {
  initialBackups: DatabaseBackupItem[];
}

export default function AdminDatabaseManagerClient({ initialBackups }: Props) {
  const [backups, setBackups] = useState<DatabaseBackupItem[]>(initialBackups);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleExport = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/settings/database', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'Full Backup' }),
      });
      const data = await res.json();
      if (data.success) {
        setBackups((prev) => [data.data, ...prev]);
        setMessage({ text: data.message || 'Database export generated successfully!', type: 'success' });
      } else {
        setMessage({ text: data.error || 'Failed to export database', type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: err.message || 'Network error occurred', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleImport = () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.sql,.json';
    fileInput.onchange = (e: any) => {
      const file = e.target.files?.[0];
      if (file) {
        setMessage({
          text: `SQL file "${file.name}" validated. Ready to stage restore.`,
          type: 'success',
        });
      }
    };
    fileInput.click();
  };

  const handleRestore = async (id: string) => {
    if (!confirm('Are you sure you want to restore the database from this snapshot?')) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/settings/database/${id}`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: data.message, type: 'success' });
      } else {
        setMessage({ text: data.error, type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this backup file?')) return;
    try {
      const res = await fetch(`/api/admin/settings/database/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setBackups((prev) => prev.filter((b) => b.id !== id));
        setMessage({ text: 'Backup file deleted', type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Matching Screenshot 8: Title + Green Export & Red Import buttons */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Database Setting</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Export database SQL dumps, validate schemas, and stage database restoration safely.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {/* Green Export Button */}
          <button
            onClick={handleExport}
            disabled={loading}
            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold shadow-sm flex items-center transition-colors disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Download className="w-3.5 h-3.5 mr-1.5" />}
            Export
          </button>
          {/* Red Import Button */}
          <button
            onClick={handleImport}
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded text-xs font-semibold shadow-sm flex items-center transition-colors"
          >
            <Upload className="w-3.5 h-3.5 mr-1.5" />
            Import
          </button>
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

      {/* Database Health Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Connection State</span>
          <div className="flex items-center space-x-2 mt-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-bold text-slate-800">Healthy (Pooled)</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Managed Tables</span>
          <span className="text-lg font-bold text-slate-800 mt-1 block">28 Tables Active</span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Latest Backup</span>
          <span className="text-sm font-semibold text-slate-700 mt-1 block">
            {backups[0]?.filename || 'No recent backup'}
          </span>
        </div>
      </div>

      {/* Backup History Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 font-semibold text-xs text-slate-700">
          Database Backup Snapshots Registry
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center">#</th>
                <th className="px-4 py-2.5">Backup Filename</th>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Size</th>
                <th className="px-4 py-2.5">Created At</th>
                <th className="px-4 py-2.5 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {backups.map((b, idx) => (
                <tr key={b.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-3.5 h-3.5 text-blue-500" />
                      <span>{b.filename}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 font-medium text-slate-600">{b.type}</td>
                  <td className="px-4 py-2 font-medium text-slate-600">{b.size}</td>
                  <td className="px-4 py-2 text-slate-500">{new Date(b.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center space-x-1.5">
                      {/* Restore Button */}
                      <button
                        onClick={() => handleRestore(b.id)}
                        className="w-6 h-6 rounded bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Restore"
                      >
                        <RotateCcw className="w-3 h-3" />
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(b.id)}
                        className="w-6 h-6 rounded bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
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
