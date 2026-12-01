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
  Eye,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Code,
} from 'lucide-react';
import type { InternshipCategoryData } from '@/lib/types';

interface AdminInternshipCategoriesManagerProps {
  initialCategories: InternshipCategoryData[];
}

export default function AdminInternshipCategoriesManager({
  initialCategories,
}: AdminInternshipCategoriesManagerProps) {
  const [categories, setCategories] = useState<InternshipCategoryData[]>(initialCategories || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state: categoryId -> value
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Delete modal state
  const [deletingCategory, setDeletingCategory] = useState<InternshipCategoryData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  // View modal state
  const [viewingCategory, setViewingCategory] = useState<InternshipCategoryData | null>(null);

  // Filter & Sort
  const filtered = categories.filter((cat) => {
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matches =
        cat.name.toLowerCase().includes(term) ||
        (cat.description && cat.description.toLowerCase().includes(term)) ||
        cat.slug.toLowerCase().includes(term);
      if (!matches) return false;
    }
    if (statusFilter !== 'all') {
      const currentStatus = cat.status || (cat.isActive ? 'Active' : 'Inactive');
      if (currentStatus !== statusFilter) return false;
    }
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      comparison = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else if (sortBy === 'status') {
      const aStatus = a.status || (a.isActive ? 'Active' : 'Inactive');
      const bStatus = b.status || (b.isActive ? 'Active' : 'Inactive');
      comparison = aStatus.localeCompare(bStatus);
    } else if (sortBy === 'programs') {
      comparison = (a.internshipCount || 0) - (b.internshipCount || 0);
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
    setStatusFilter('all');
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

  const handleSequenceSave = async (cat: InternshipCategoryData) => {
    const newSeq = sequenceInputs[cat.id] !== undefined ? sequenceInputs[cat.id] : (cat.sequence || 0);
    if (newSeq === cat.sequence) return;

    setSavingSequenceId(cat.id);
    try {
      const res = await fetch(`/api/admin/internship-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ sequence: newSeq }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? { ...c, sequence: newSeq } : c))
        );
      } else {
        alert(data.error || 'Failed to update sequence number.');
      }
    } catch (e) {
      console.error(e);
      alert('Error updating sequence.');
    } finally {
      setSavingSequenceId(null);
    }
  };

  // Status Toggle Switch
  const handleToggleStatus = async (cat: InternshipCategoryData) => {
    const currentStatus = cat.status || (cat.isActive ? 'Active' : 'Inactive');
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';

    // Optimistic update
    setCategories((prev) =>
      prev.map((c) =>
        c.id === cat.id
          ? { ...c, status: newStatus, isActive: newStatus === 'Active' }
          : c
      )
    );

    try {
      const res = await fetch(`/api/admin/internship-categories/${cat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        // Rollback
        setCategories((prev) =>
          prev.map((c) => (c.id === cat.id ? cat : c))
        );
        alert(data.error || 'Failed to update status.');
      }
    } catch (e) {
      // Rollback
      setCategories((prev) =>
        prev.map((c) => (c.id === cat.id ? cat : c))
      );
      alert('Network error updating status.');
    }
  };

  // Delete Category
  const handleDeleteConfirm = async () => {
    if (!deletingCategory) return;
    setIsSubmitting(true);
    setDeleteError(null);

    try {
      const res = await fetch(`/api/admin/internship-categories/${deletingCategory.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setCategories((prev) => prev.filter((c) => c.id !== deletingCategory.id));
        setDeletingCategory(null);
      } else {
        setDeleteError(data.error || 'Failed to delete category.');
      }
    } catch (err: any) {
      setDeleteError(err.message || 'Error deleting category.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate pagination buttons
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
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
            Internship Category
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage technology domains, sequence order, and visibility across internship listings.
          </p>
        </div>

        <div>
          <Link
            href="/admin/internship-categories/create"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Data</span>
          </Link>
        </div>
      </div>

      {/* Filter Toolbar matching Screenshot 1 */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 items-center">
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
              <option value="programs">Programs Count</option>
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

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search category..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Reset button */}
          <div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full px-3 py-2 text-xs font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg inline-flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Container matching Screenshot 1 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-bold">
                <th className="py-3 px-4 w-12 text-center">#</th>
                <th className="py-3 px-4 min-w-[200px]">Name</th>
                <th className="py-3 px-4 min-w-[160px]">Sequence</th>
                <th className="py-3 px-4 w-36 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedCategories.length > 0 ? (
                paginatedCategories.map((cat, idx) => {
                  const currentInputValue =
                    sequenceInputs[cat.id] !== undefined
                      ? sequenceInputs[cat.id]
                      : (cat.sequence || 0);

                  const catStatus = cat.status || (cat.isActive ? 'Active' : 'Inactive');

                  return (
                    <tr
                      key={cat.id}
                      className="hover:bg-slate-50/60 transition-colors text-slate-700"
                    >
                      {/* Row Number */}
                      <td className="py-3 px-4 text-center font-medium text-slate-500">
                        {startIndex + idx + 1}
                      </td>

                      {/* Name */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setViewingCategory(cat)}
                            className="font-semibold text-slate-900 hover:text-blue-600 transition-colors text-left cursor-pointer"
                          >
                            {cat.name}
                          </button>
                          {cat.internshipCount !== undefined && cat.internshipCount > 0 && (
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-blue-50 text-blue-700 border border-blue-200">
                              {cat.internshipCount}
                            </span>
                          )}
                        </div>
                        {cat.description && (
                          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                            {cat.description}
                          </p>
                        )}
                      </td>

                      {/* Sequence Number Input */}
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
                            className="w-24 px-2.5 py-1 text-xs border border-slate-300 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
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
                            href={`/admin/internship-categories/${cat.id}/edit`}
                            className="p-1.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center"
                            title="Edit Category"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete button (Red square with trash) */}
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteError(null);
                              setDeletingCategory(cat);
                            }}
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
                              catStatus === 'Active'
                                ? 'bg-[#28a745]'
                                : 'bg-slate-300'
                            }`}
                            title={`Status: ${catStatus} (Click to toggle)`}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                                catStatus === 'Active'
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
                    No internship categories found.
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

            {/* Page Numbers */}
            {getPageNumbers().map((p, i) =>
              typeof p === 'number' ? (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentPage(p)}
                  className={`w-8 h-8 rounded text-xs font-semibold transition-colors cursor-pointer ${
                    p === safePage
                      ? 'bg-[#007bff] text-white shadow-xs'
                      : 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              ) : (
                <span key={i} className="px-1 text-slate-400">
                  {p}
                </span>
              )
            )}

            {/* Next */}
            <button
              type="button"
              disabled={safePage === totalPages || totalRecords === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-2.5 py-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Next ›
            </button>

            {/* Last */}
            <button
              type="button"
              disabled={safePage === totalPages || totalRecords === 0}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete Category</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete the category{' '}
              <strong className="text-slate-800 font-semibold">
                "{deletingCategory.name}"
              </strong>
              ?
            </p>

            {deletingCategory.internshipCount !== undefined && deletingCategory.internshipCount > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800">
                Warning: This category currently has {deletingCategory.internshipCount} linked internship program(s).
              </div>
            )}

            {deleteError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
                {deleteError}
              </div>
            )}

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  setDeletingCategory(null);
                  setDeleteError(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleDeleteConfirm}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 space-y-4 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Code className="w-5 h-5 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  {viewingCategory.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingCategory(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-400 font-semibold block">SEO Slug:</span>
                  <span className="font-mono text-blue-700 font-medium">/{viewingCategory.slug}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Sequence Number:</span>
                  <span className="font-mono font-medium">{viewingCategory.sequence || 0}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Status:</span>
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                      (viewingCategory.status || 'Active') === 'Active'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {viewingCategory.status || (viewingCategory.isActive ? 'Active' : 'Inactive')}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block">Programs Count:</span>
                  <span className="font-medium text-slate-800">{viewingCategory.internshipCount || 0}</span>
                </div>
              </div>

              {viewingCategory.description && (
                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Description:</span>
                  <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                    {viewingCategory.description}
                  </p>
                </div>
              )}

              {viewingCategory.metaTitle && (
                <div>
                  <span className="text-slate-400 font-semibold block mb-0.5">Meta Title:</span>
                  <p className="text-slate-700 font-medium">{viewingCategory.metaTitle}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
              <Link
                href={`/admin/internship-categories/${viewingCategory.id}/edit`}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#007bff] hover:bg-[#0069d9] rounded-lg transition-colors inline-flex items-center space-x-1"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Edit Category</span>
              </Link>
              <button
                type="button"
                onClick={() => setViewingCategory(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
