'use client';

import React, { useState } from 'react';
import type { CronjobItem } from '@/lib/management-types';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Play,
  Clock,
  Terminal,
} from 'lucide-react';

interface Props {
  initialRecords: CronjobItem[];
}

export default function AdminCronjobsManager({ initialRecords }: Props) {
  const [records, setRecords] = useState<CronjobItem[]>(initialRecords);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<CronjobItem | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    command: '',
    schedule: '',
    description: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const filtered = records.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.command.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({ name: '', command: '', schedule: '0 0 * * *', description: '' });
    setModalOpen(true);
  };

  const openEditModal = (item: CronjobItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      command: item.command,
      schedule: item.schedule,
      description: item.description || '',
    });
    setModalOpen(true);
  };

  const handleRunNow = async (id: number) => {
    try {
      const res = await fetch(`/api/admin/cronjobs/${id}/run`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) =>
          prev.map((c) => (c.id === id ? { ...c, lastRun: data.timestamp } : c))
        );
        setMessage({ text: data.message, type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    }
  };

  const handleToggleStatus = async (item: CronjobItem) => {
    const nextStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/cronjobs/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.map((c) => (c.id === item.id ? { ...c, status: nextStatus } : c)));
      }
    } catch (err) {
      //
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this scheduled cronjob?')) return;
    try {
      const res = await fetch(`/api/admin/cronjobs/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((c) => c.id !== id));
        setMessage({ text: 'Cronjob deleted successfully', type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/cronjobs/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => prev.map((c) => (c.id === editingItem.id ? data.data : c)));
          setModalOpen(false);
          setMessage({ text: 'Cronjob updated successfully', type: 'success' });
        }
      } else {
        const res = await fetch('/api/admin/cronjobs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...formData, status: 'Active' }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => [data.data, ...prev]);
          setModalOpen(false);
          setMessage({ text: 'Cronjob schedule created successfully', type: 'success' });
        }
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Matching Screenshot 9 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Cronjobs</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Automated command executions, daily backups, cache purges, and background email dispatchers.
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm flex items-center transition-colors"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          Add Data
        </button>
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

      {/* Top Filter Bar */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <select className="px-2 py-1 border border-slate-300 rounded text-xs focus:outline-none">
            <option>20</option>
            <option>50</option>
            <option>100</option>
          </select>
        </div>
        <div className="relative w-64">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search cronjob..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Table Matching Screenshot 9 */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center">#</th>
                <th className="px-4 py-2.5">Cron Job</th>
                <th className="px-4 py-2.5 w-36 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <Terminal className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span className="font-mono text-slate-800 text-[11px] bg-slate-50 px-2 py-0.5 rounded border border-slate-200">
                          {item.command}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 text-[11px] text-slate-400 pl-5">
                        <span>{item.name}</span>
                        {item.lastRun && <span>• Last run: {item.lastRun}</span>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center space-x-1.5">
                      {/* Run Now Button */}
                      <button
                        onClick={() => handleRunNow(item.id)}
                        className="w-6 h-6 rounded bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Run Now"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" />
                      </button>
                      {/* Edit Button */}
                      <button
                        onClick={() => openEditModal(item)}
                        className="w-6 h-6 rounded bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Edit"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      {/* Delete Button */}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-6 h-6 rounded bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      {/* Switch Toggle */}
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
                          item.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'
                        }`}
                        title={item.status}
                      >
                        <div
                          className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                            item.status === 'Active' ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No cronjobs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">
                {editingItem ? 'Edit Cronjob' : 'Add Cronjob'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cron Task Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g. Nightly Database Backup"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Cron Job Execution Command <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.command}
                  onChange={(e) => setFormData({ ...formData, command: e.target.value })}
                  required
                  placeholder="0 0 * * * curl https://.../cronjob/send-db-backup.php"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs font-mono focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Schedule Frequency</label>
                <input
                  type="text"
                  value={formData.schedule}
                  onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
                  placeholder="e.g. 0 0 * * * (Daily at Midnight)"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Brief note on what this cronjob performs"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-1.5 border border-slate-200 text-slate-600 rounded text-xs font-medium hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm transition-colors"
                >
                  {saving ? 'Saving...' : editingItem ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
