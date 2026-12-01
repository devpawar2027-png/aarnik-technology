'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2,
  AlertTriangle,
  RotateCcw,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react';
import { ServiceCategoryData } from '@/lib/types';

interface AdminServiceCategoriesManagerProps {
  initialCategories: ServiceCategoryData[];
}

export default function AdminServiceCategoriesManager({
  initialCategories,
}: AdminServiceCategoriesManagerProps) {
  const [categories, setCategories] = useState<ServiceCategoryData[]>(initialCategories || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state: categoryId -> value
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Delete modal state
  const [deletingCategory, setDeletingCategory] = useState<ServiceCategoryData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter & Sort
  const filtered = categories.filter((cat) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      cat.name.toLowerCase().includes(term) ||
      (cat.description && cat.description.toLowerCase().includes(term))
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      comparison = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortBy === 'status') {
      comparison = a.status.localeCompare(b.status);
    } else {
      comparison = (a.id || 0) - (b.id || 0);
    }
    return sortOrder === 'ASC' ? comparison : -comparison;
  });

  // Pagination calculations
  const totalRecords = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * recordsPerPage;
  const endIndex = Math.min(startIndex + recordsPerPage, totalRecords);
  const paginatedCategories = sorted.slice(startIndex, endIndex);

  // Reset filters
  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('sequence');
    setSortOrder('ASC');
    setSearchTerm('');
    setCurrentPage(1);
  };

  // Inline Sequence Update
  const handleSequenceChange = (id: number, val: string) => {
    const num = val === '' ? 0 : parseInt(val, 10);
    setSequenceInputs((prev) => ({
      ...prev,
      [id]: isNaN(num) ? 0 : num,
    }));
  };

  const handleSequenceSave = async (cat: ServiceCategoryData) => {
    const newSeq = sequenceInputs[cat.id] !== undefined ? sequenceInputs[cat.id] : cat.sequence;
    if (newSeq === cat.sequence) return;

    setSavingSequenceId(cat.id);
    try {
      const res = await fetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? { ...c, sequence: newSeq } : c))
        );
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update sequence');
      }
    } catch (e) {
      alert('Error updating sequence');
    } finally {
      setSavingSequenceId(null);
    }
  };

  // Toggle Status
  const handleToggleStatus = async (cat: ServiceCategoryData) => {
    const nextStatus = cat.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/admin/service-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? { ...c, status: nextStatus } : c))
        );
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update status');
      }
    } catch (e) {
      alert('Error updating status');
    }
  };

  // Delete Category
  const handleDeleteCategory = async () => {
    if (!deletingCategory) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/admin/service-categories/${deletingCategory.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setCategories((prev) => prev.filter((c) => c.id !== deletingCategory.id));
        setDeletingCategory(null);
      } else {
        const json = await res.json();
        alert(json.error || 'Failed to delete category');
      }
    } catch (e) {
      alert('Network error deleting category');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate Page Numbers with Ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push('...');
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }
      if (safePage < totalPages - 2) pages.push('...');
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="space-y-4">
      {/* Top Header matching Screenshot 1 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Service Category
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage service categories, sequence order, and visibility across the corporate website.
          </p>
        </div>

        <div>
          <Link
            href="/admin/service-categories/create"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Data</span>
          </Link>
        </div>
      </div>

      {/* Filter Toolbar matching Screenshot 1 */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 items-center">
          {/* Records per page */}
          <div>
            <select
              value={recordsPerPage}
              onChange={(e) => {
                setRecordsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="sequence">Sequence Number</option>
              <option value="name">Name</option>
              <option value="status">Status</option>
            </select>
          </div>

          {/* Sort Order */}
          <div>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ASC">ASC</option>
              <option value="DESC">DESC</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search category name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-8 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Reset Button */}
          <div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 font-medium inline-flex items-center justify-center space-x-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Categories Table matching Screenshot 1 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <th className="py-3 px-4 w-16">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4 w-1/2">Sequence</th>
                <th className="py-3 px-4 text-center w-36">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {paginatedCategories.length > 0 ? (
                paginatedCategories.map((cat, idx) => {
                  const rowNumber = startIndex + idx + 1;
                  const currentInputValue =
                    sequenceInputs[cat.id] !== undefined
                      ? sequenceInputs[cat.id]
                      : cat.sequence;

                  return (
                    <tr
                      key={cat.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      {/* # Number */}
                      <td className="py-3 px-4 font-medium text-slate-600">
                        {rowNumber}
                      </td>

                      {/* Name */}
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{cat.name}</div>
                        {cat.description && (
                          <div className="text-[11px] text-slate-400 line-clamp-1">
                            {cat.description}
                          </div>
                        )}
                      </td>

                      {/* Sequence Input (Inline editable matching Screenshot 1) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={currentInputValue}
                            onChange={(e) => handleSequenceChange(cat.id, e.target.value)}
                            onBlur={() => handleSequenceSave(cat)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                (e.target as HTMLInputElement).blur();
                              }
                            }}
                            className="w-full max-w-sm px-3 py-1.5 text-xs border border-slate-300 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                          />
                          {savingSequenceId === cat.id && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                          )}
                        </div>
                      </td>

                      {/* Actions: Edit (Blue), Delete (Red), Toggle Switch (Green/Gray) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center space-x-2">
                          {/* Edit button: navigates to dedicated edit page */}
                          <Link
                            href={`/admin/service-categories/${cat.id}/edit`}
                            className="p-1.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center"
                            title="Edit Category"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete button (Red square with trash) */}
                          <button
                            type="button"
                            onClick={() => setDeletingCategory(cat)}
                            className="p-1.5 rounded-md bg-[#dc3545] hover:bg-[#c82333] text-white shadow-sm transition-colors cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Active / Inactive Toggle Switch */}
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(cat)}
                            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                              cat.status === 'Active'
                                ? 'bg-[#28a745]'
                                : 'bg-slate-300'
                            }`}
                            title={`Status: ${cat.status} (Click to toggle)`}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                                cat.status === 'Active'
                                  ? 'translate-x-5'
                                  : 'translate-x-0'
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
                    No service categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar matching Reference */}
        <div className="p-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <div>
            Showing {totalRecords === 0 ? 0 : startIndex + 1} to {endIndex} of{' '}
            {totalRecords} entries
          </div>

          <div className="flex items-center space-x-1">
            {/* First */}
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage(1)}
              className="px-2.5 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              « First
            </button>

            {/* Prev */}
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-2.5 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              ‹ Prev
            </button>

            {/* Pages */}
            {getPageNumbers().map((p, i) =>
              typeof p === 'number' ? (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentPage(p)}
                  className={`px-3 py-1.5 rounded font-medium transition-colors cursor-pointer ${
                    p === safePage
                      ? 'bg-[#0B3D91] text-white border border-[#0B3D91]'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ) : (
                <span key={i} className="px-2 text-slate-400">
                  ...
                </span>
              )
            )}

            {/* Next */}
            <button
              type="button"
              disabled={safePage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next ›
            </button>

            {/* Last */}
            <button
              type="button"
              disabled={safePage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(totalPages)}
              className="px-2.5 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Last »
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deletingCategory && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Delete Category</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              Are you sure you want to permanently delete category{' '}
              <strong className="text-slate-900">{deletingCategory.name}</strong>?
            </p>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setDeletingCategory(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteCategory}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#dc3545] hover:bg-[#c82333] shadow-sm inline-flex items-center space-x-1.5 disabled:opacity-60"
              >
                {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
