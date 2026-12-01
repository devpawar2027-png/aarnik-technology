'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  RotateCcw,
  Edit2,
  Trash2,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import type { AdminPortfolioCategory } from '@/lib/management-types';

interface AdminPortfolioCategoriesManagerProps {
  initialCategories: AdminPortfolioCategory[];
}

export default function AdminPortfolioCategoriesManager({
  initialCategories,
}: AdminPortfolioCategoriesManagerProps) {
  const [categories, setCategories] = useState<AdminPortfolioCategory[]>(initialCategories || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);

  // Delete target & state
  const [deleteTarget, setDeleteTarget] = useState<AdminPortfolioCategory | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sorting
  const sorted = [...categories].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      comparison = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else {
      comparison = a.id - b.id;
    }
    return sortOrder === 'ASC' ? comparison : -comparison;
  });

  // Pagination
  const totalRecords = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * recordsPerPage;
  const endIndex = Math.min(startIndex + recordsPerPage, totalRecords);
  const paginated = sorted.slice(startIndex, endIndex);

  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('sequence');
    setSortOrder('ASC');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleSequenceChange = (id: number, val: string) => {
    const num = val === '' ? 0 : parseInt(val, 10);
    setSequenceInputs((prev) => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleSequenceSave = async (cat: AdminPortfolioCategory) => {
    const newSeq = sequenceInputs[cat.id] !== undefined ? sequenceInputs[cat.id] : cat.sequence;
    if (newSeq === cat.sequence) return;

    setSavingSequenceId(cat.id);
    try {
      const res = await fetch(`/api/admin/portfolio-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? { ...c, sequence: newSeq } : c))
        );
      }
    } catch (err) {
      console.error('Failed to update sequence', err);
    } finally {
      setSavingSequenceId(null);
    }
  };

  const handleToggleStatus = async (cat: AdminPortfolioCategory) => {
    const nextStatus = cat.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(cat.id);

    try {
      const res = await fetch(`/api/admin/portfolio-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? { ...c, status: nextStatus } : c))
        );
      }
    } catch (err) {
      console.error('Failed to toggle status', err);
    } finally {
      setTogglingStatusId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/admin/portfolio-categories/${deleteTarget.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete category');
      }
      setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred during deletion');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Page Title & Add Data Button matching Screenshot 2 */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">Portfolio Category</h1>
        <Link
          href="/admin/portfolio-categories/create"
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold rounded shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Data</span>
        </Link>
      </div>

      {/* Error alert if relationship block or failure */}
      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-800 font-bold ml-2">
            Dismiss
          </button>
        </div>
      )}

      {/* Filter Row matching Screenshot 2 */}
      <div className="bg-white p-3 rounded-lg border border-slate-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Records per page */}
          <select
            value={recordsPerPage}
            onChange={(e) => {
              setRecordsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>

          {/* Sort By Field */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value="sequence">Sequence Number</option>
            <option value="name">Name</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value="ASC">ASC</option>
            <option value="DESC">DESC</option>
          </select>

          {(sortBy !== 'sequence' || sortOrder !== 'ASC' || recordsPerPage !== 20) && (
            <button
              onClick={handleReset}
              className="px-2.5 py-1.5 text-slate-500 hover:text-slate-800 border border-slate-200 rounded flex items-center space-x-1 hover:bg-slate-50 transition-colors"
              title="Reset Filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Table matching Screenshot 2 */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <th className="py-2.5 px-3 w-12 text-center border-r border-slate-200">#</th>
                <th className="py-2.5 px-4 border-r border-slate-200">Name</th>
                <th className="py-2.5 px-4 w-64 border-r border-slate-200 text-center">Sequence</th>
                <th className="py-2.5 px-4 w-36 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {paginated.length > 0 ? (
                paginated.map((cat, idx) => {
                  const rowSeq = sequenceInputs[cat.id] !== undefined ? sequenceInputs[cat.id] : cat.sequence;
                  const isSaving = savingSequenceId === cat.id;
                  const isToggling = togglingStatusId === cat.id;

                  return (
                    <tr key={cat.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-2.5 px-3 text-center border-r border-slate-100 text-slate-500 font-semibold">
                        {startIndex + idx + 1}
                      </td>

                      <td className="py-2.5 px-4 border-r border-slate-100 font-semibold text-slate-900">
                        <Link
                          href={`/admin/portfolio-categories/${cat.id}/edit`}
                          className="hover:text-[#007bff] transition-colors"
                        >
                          {cat.name}
                        </Link>
                        {cat.projectCount !== undefined && cat.projectCount > 0 && (
                          <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-500 font-normal">
                            {cat.projectCount} project(s)
                          </span>
                        )}
                      </td>

                      {/* Sequence Input */}
                      <td className="py-2.5 px-4 border-r border-slate-100 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <input
                            type="number"
                            min={0}
                            value={rowSeq}
                            onChange={(e) => handleSequenceChange(cat.id, e.target.value)}
                            onBlur={() => handleSequenceSave(cat)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSequenceSave(cat)}
                            className="w-20 border border-slate-300 rounded px-2 py-1 text-center text-xs font-semibold focus:outline-none focus:border-[#007bff]"
                          />
                          {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#007bff]" />}
                        </div>
                      </td>

                      {/* Action Buttons: Edit (blue), Delete (red), Active switch (green/red) */}
                      <td className="py-2.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          <Link
                            href={`/admin/portfolio-categories/${cat.id}/edit`}
                            className="p-1.5 rounded bg-[#007bff] hover:bg-[#0069d9] text-white transition-colors cursor-pointer shadow-2xs inline-block"
                            title="Edit Category"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => {
                              setErrorMessage(null);
                              setDeleteTarget(cat);
                            }}
                            className="p-1.5 rounded bg-[#dc3545] hover:bg-[#c82333] text-white transition-colors cursor-pointer shadow-2xs"
                            title="Delete Category"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStatus(cat)}
                            disabled={isToggling}
                            className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                              cat.status === 'Active' ? 'bg-[#28a745]' : 'bg-[#dc3545]'
                            }`}
                            title={`Status: ${cat.status}. Click to toggle.`}
                          >
                            <div
                              className={`w-4 h-4 rounded-full bg-white transition-transform transform shadow-xs ${
                                cat.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-400">
                    No portfolio categories found. Click &quot;Add Data&quot; to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 bg-slate-50/50">
            <div>
              Showing {startIndex + 1} to {endIndex} of {totalRecords} records
            </div>

            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={() => setCurrentPage(1)}
                disabled={safePage === 1}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setCurrentPage(pNum)}
                  className={`px-2.5 py-1 rounded text-xs font-semibold ${
                    safePage === pNum
                      ? 'bg-[#007bff] text-white'
                      : 'border border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {pNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage(totalPages)}
                disabled={safePage === totalPages}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-center space-x-2 text-[#dc3545]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-bold text-sm text-slate-900">Delete Category</h3>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to delete <span className="font-bold text-slate-900">&quot;{deleteTarget.name}&quot;</span>?
            </p>
            {deleteTarget.projectCount !== undefined && deleteTarget.projectCount > 0 && (
              <div className="p-2.5 bg-amber-50 border border-amber-200 text-amber-800 rounded text-[11px]">
                Warning: This category currently has {deleteTarget.projectCount} project(s) associated with it. Deletion will be rejected by safety check.
              </div>
            )}
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-3 py-1.5 rounded border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-3.5 py-1.5 rounded bg-[#dc3545] hover:bg-[#c82333] text-white text-xs font-bold flex items-center space-x-1"
              >
                {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
