'use client';

import React, { useState } from 'react';
import type { ReceiveMailItem } from '@/lib/management-types';
import {
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  X,
  Search,
  Mail,
} from 'lucide-react';

interface Props {
  initialRecords: ReceiveMailItem[];
}

export default function AdminReceiveMailManager({ initialRecords }: Props) {
  const [records, setRecords] = useState<ReceiveMailItem[]>(initialRecords);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('id');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ReceiveMailItem | null>(null);
  const [emailInput, setEmailInput] = useState('');
  const [labelInput, setLabelInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const filtered = records.filter(
    (r) =>
      !search ||
      r.email.toLowerCase().includes(search.toLowerCase()) ||
      (r.label && r.label.toLowerCase().includes(search.toLowerCase()))
  );

  const sorted = [...filtered].sort((a, b) => {
    let cmp = 0;
    if (sortBy === 'email') {
      cmp = a.email.localeCompare(b.email);
    } else {
      cmp = a.id - b.id;
    }
    return sortOrder === 'ASC' ? cmp : -cmp;
  });

  const openAddModal = () => {
    setEditingItem(null);
    setEmailInput('');
    setLabelInput('');
    setModalOpen(true);
  };

  const openEditModal = (item: ReceiveMailItem) => {
    setEditingItem(item);
    setEmailInput(item.email);
    setLabelInput(item.label || '');
    setModalOpen(true);
  };

  const handleToggleStatus = async (item: ReceiveMailItem) => {
    const nextStatus = item.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/settings/receive-mail/${item.id}`, {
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
    if (!confirm('Are you sure you want to delete this mail recipient?')) return;
    try {
      const res = await fetch(`/api/admin/settings/receive-mail/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setRecords((prev) => prev.filter((r) => r.id !== id));
        setMessage({ text: 'Recipient removed successfully', type: 'success' });
      }
    } catch (err: any) {
      setMessage({ text: err.message, type: 'error' });
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setSaving(true);

    try {
      if (editingItem) {
        const res = await fetch(`/api/admin/settings/receive-mail/${editingItem.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailInput, label: labelInput }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => prev.map((r) => (r.id === editingItem.id ? data.data : r)));
          setModalOpen(false);
          setMessage({ text: 'Recipient updated successfully', type: 'success' });
        }
      } else {
        const res = await fetch('/api/admin/settings/receive-mail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: emailInput, label: labelInput }),
        });
        const data = await res.json();
        if (data.success) {
          setRecords((prev) => [data.data, ...prev]);
          setModalOpen(false);
          setMessage({ text: 'Mail recipient added successfully', type: 'success' });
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
      {/* Header Matching Screenshot 4 */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Receive Mail</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Designated inbox addresses that receive inbound website form submissions and quotations.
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

      {/* Top Filter Bar Matching Screenshot 8 */}
      <div className="bg-white rounded-lg border border-slate-200 p-3 flex flex-wrap items-center gap-2">
        <select
          value={recordsPerPage}
          onChange={(e) => setRecordsPerPage(Number(e.target.value))}
          className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
        >
          <option value="id">Id</option>
          <option value="email">Email</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
          className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
        >
          <option value="ASC">ASC</option>
          <option value="DESC">DESC</option>
        </select>
      </div>

      {/* Compact Table Exactly Matching Screenshot 8 */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 border-collapse">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200 font-semibold">
              <tr>
                <th className="px-4 py-2.5 w-12 text-center border-r border-slate-200">#</th>
                <th className="px-4 py-2.5 border-r border-slate-200">Id</th>
                <th className="px-4 py-2.5 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.slice(0, recordsPerPage).map((item, idx) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-4 py-2 text-center font-medium text-slate-500">{idx + 1}</td>
                  <td className="px-4 py-2 font-medium text-slate-800">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.email}</span>
                      {item.label && (
                        <span className="text-[10px] text-slate-400 font-normal">({item.label})</span>
                      )}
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
                  <td colSpan={3} className="px-4 py-8 text-center text-slate-400 text-xs">
                    No receive mail addresses found.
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
          <div className="bg-white rounded-xl max-w-md w-full shadow-xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-800">
                {editingItem ? 'Edit Receive Mail' : 'Add Receive Mail'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  placeholder="e.g. info@aarniktechnology.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Purpose / Label</label>
                <input
                  type="text"
                  value={labelInput}
                  onChange={(e) => setLabelInput(e.target.value)}
                  placeholder="e.g. Website Contact Form"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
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
