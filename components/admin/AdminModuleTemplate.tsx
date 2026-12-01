'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Plus,
  Trash2,
  Edit,
  Check,
  Eye,
  SlidersHorizontal,
  Layers,
  ArrowUpRight
} from 'lucide-react';

export interface ModuleRecord {
  id: number | string;
  name: string;
  subtitle?: string;
  category?: string;
  status?: string;
  updatedAt?: string;
  metadata?: string;
}

interface AdminModuleTemplateProps {
  moduleName: string;
  section: string;
  description: string;
  initialRecords: ModuleRecord[];
  primaryButtonLabel?: string;
  emptyStateMessage?: string;
}

export default function AdminModuleTemplate({
  moduleName,
  section,
  description,
  initialRecords,
  primaryButtonLabel = `+ Add ${moduleName}`,
  emptyStateMessage = `No ${moduleName.toLowerCase()} records found. Click below to add a new record.`,
}: AdminModuleTemplateProps) {
  const [records, setRecords] = useState<ModuleRecord[]>(initialRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEntryName, setNewEntryName] = useState('');
  const [newEntrySubtitle, setNewEntrySubtitle] = useState('');

  const filtered = records.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.subtitle && r.subtitle.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.category && r.category.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      filterStatus === 'all'
        ? true
        : (r.status || 'Active').toLowerCase() === filterStatus.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntryName.trim()) return;

    const newRecord: ModuleRecord = {
      id: Date.now(),
      name: newEntryName.trim(),
      subtitle: newEntrySubtitle.trim() || 'Custom entry',
      category: moduleName,
      status: 'Active',
      updatedAt: new Date().toLocaleDateString(),
    };

    setRecords([newRecord, ...records]);
    setNewEntryName('');
    setNewEntrySubtitle('');
    setIsModalOpen(false);
  };

  const handleDelete = (id: number | string) => {
    if (confirm('Are you sure you want to delete this record?')) {
      setRecords(records.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div>
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            {section} Module
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">
            {moduleName} Management ({records.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{description}</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold transition-all shadow-md inline-flex items-center cursor-pointer"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            <span>{primaryButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Total {moduleName}
          </span>
          <div className="text-2xl font-black text-slate-900 mt-1">{records.length}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">
            Active / Live
          </span>
          <div className="text-2xl font-black text-emerald-600 mt-1">
            {records.filter((r) => (r.status || 'Active') === 'Active').length}
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B3D91]">
            Last Sync
          </span>
          <div className="text-sm font-bold text-slate-700 mt-2">Real-Time Database</div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden space-y-4">
        {/* Search & Filter Bar */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${moduleName.toLowerCase()}...`}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs text-slate-400 font-medium">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft / Inactive</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="p-4 font-bold">ID</th>
                <th className="p-4 font-bold">Title / Name</th>
                <th className="p-4 font-bold">Category & Details</th>
                <th className="p-4 font-bold">Updated</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((record, index) => (
                <tr key={record.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-400">#{index + 1}</td>
                  <td className="p-4 font-bold text-slate-900">{record.name}</td>
                  <td className="p-4 text-slate-500 max-w-xs truncate">
                    {record.subtitle || record.category || 'Standard Record'}
                  </td>
                  <td className="p-4 text-slate-400 whitespace-nowrap">
                    {record.updatedAt || 'Recent'}
                  </td>
                  <td className="p-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      <Check className="w-3 h-3 mr-1" /> {record.status || 'Active'}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-1 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => alert(`Viewing details for ${record.name}`)}
                      className="p-1.5 text-slate-400 hover:text-[#0B3D91] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(record.id)}
                      className="p-1.5 text-slate-400 hover:text-[#EF4444] hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    {emptyStateMessage}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Record Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddRecord}
            className="bg-white rounded-3xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4"
          >
            <h3 className="text-base font-bold text-slate-900">
              Create New {moduleName} Entry
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Name / Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder={`Enter ${moduleName.toLowerCase()} name...`}
                  value={newEntryName}
                  onChange={(e) => setNewEntryName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Description / Details
                </label>
                <textarea
                  rows={2}
                  placeholder="Enter details..."
                  value={newEntrySubtitle}
                  onChange={(e) => setNewEntrySubtitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#0B3D91] text-white text-xs font-bold hover:bg-[#082965] transition-colors cursor-pointer"
              >
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

