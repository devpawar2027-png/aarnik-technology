'use client';

import React, { useState } from 'react';
import type { ProjectScriptItem } from '@/lib/management-types';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Code,
} from 'lucide-react';

interface Props {
  initialRecords: ProjectScriptItem[];
}

export default function AdminProjectScriptsManager({ initialRecords }: Props) {
  const [records, setRecords] = useState<ProjectScriptItem[]>(initialRecords);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProjectScriptItem | null>(null);
  const [formData, setFormData] = useState<{
    name: string;
    location: 'After Head Start' | 'Before Head End' | 'After Body Start' | 'Before Body End';
    scriptCode: string;
  }>({
    name: '',
    location: 'After Head Start',
    scriptCode: '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const filtered = records.filter(
    (r) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      location: 'After Head Start',
      scriptCode: '',
    });
    setModalOpen(true);
  };

  const openEditModal = (item: ProjectScriptItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      location: item.location,
      scriptCode: item.scriptCode,
    });
    setModalOpen(true);
  };

  const handleToggleStatus = async (item: ProjectScriptItem) => {
    const nextStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/settings/project-scripts/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.map((r) => (r.id === item.id ? { ...r, status: nextStatus } : r)));
      }
    } catch (err) {
      //
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this script?')) return;
    try {
      const res = await fetch(`/api/admin/settings/project-scripts/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        setMessage({ text: 'Script removed successfully', type: 'success' });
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
        const res = await fetch(`/api/admin/settings/project-scripts/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => prev.map((r) => (r.id === editingItem.id ? data.data : r)));
          setModalOpen(false);
          setMessage({ text: 'Project script updated successfully', type: 'success' });
        }
      } else {
        const res = await fetch('/api/admin/settings/project-scripts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...formData,
            status: 'Active',
          }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => [data.data, ...prev]);
          setModalOpen(false);
          setMessage({ text: 'Project script added successfully', type: 'success' });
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
      {/* Header Matching Screenshot 6 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Project Scripts</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Inject analytics tags, conversion pixels, and live customer chat scripts safely into public pages.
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
            placeholder="Search script..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Compact Table Exactly Matching Screenshot 6 */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center">#</th>
                <th className="px-4 py-2.5 w-48">For?</th>
                <th className="px-4 py-2.5">Name?</th>
                <th className="px-4 py-2.5 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium">
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                      {item.location}
                    </span>
                  </td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center space-x-2">
                      <Code className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center space-x-1.5">
                      {/* Edit Button (Blue) */}
                      <button
                        onClick={() => openEditModal(item)}
                        className="w-6 h-6 rounded bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Edit"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                      {/* Delete Button (Red) */}
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="w-6 h-6 rounded bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center transition-colors shadow-xs"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      {/* Switch Toggle (Green / Gray) */}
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
                  <td colSpan={4} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No project scripts configured.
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
                {editingItem ? 'Edit Project Script' : 'Add Project Script'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Script Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="e.g. Google Analytics 4 (GA4)"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Location (For?) <span className="text-rose-500">*</span>
                </label>
                <select
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value as any })}
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                >
                  <option value="After Head Start">After Head Start</option>
                  <option value="Before Head End">Before Head End</option>
                  <option value="After Body Start">After Body Start</option>
                  <option value="Before Body End">Before Body End</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Script Code <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={5}
                  value={formData.scriptCode}
                  onChange={(e) => setFormData({ ...formData, scriptCode: e.target.value })}
                  required
                  placeholder="<script>...</script>"
                  className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs font-mono text-slate-700 focus:ring-1 focus:ring-blue-500 focus:outline-none"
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
