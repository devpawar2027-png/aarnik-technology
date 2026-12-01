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
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Sparkles,
} from 'lucide-react';
import type { AdminTechnologyItem } from '@/lib/management-types';

interface AdminTechnologiesManagerProps {
  initialTechnologies: AdminTechnologyItem[];
}

export default function AdminTechnologiesManager({
  initialTechnologies,
}: AdminTechnologiesManagerProps) {
  const [technologies, setTechnologies] = useState<AdminTechnologyItem[]>(
    initialTechnologies || []
  );
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Is Top toggle state (Independent from Status)
  const [togglingIsTopId, setTogglingIsTopId] = useState<number | null>(null);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);

  // Delete target & state
  const [deleteTarget, setDeleteTarget] = useState<AdminTechnologyItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sorting
  const sorted = [...technologies].sort((a, b) => {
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

  const handleSequenceSave = async (tech: AdminTechnologyItem) => {
    const newSeq = sequenceInputs[tech.id] !== undefined ? sequenceInputs[tech.id] : tech.sequence;
    if (newSeq === tech.sequence) return;

    setSavingSequenceId(tech.id);
    try {
      const res = await fetch(`/api/admin/pages/technologies/${tech.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setTechnologies((prev) =>
          prev.map((t) => (t.id === tech.id ? { ...t, sequence: newSeq } : t))
        );
      }
    } catch (err) {
      console.error('Failed to update sequence', err);
    } finally {
      setSavingSequenceId(null);
    }
  };

  // Independent "Is Top?" toggle
  const handleToggleIsTop = async (tech: AdminTechnologyItem) => {
    const nextIsTop = !tech.isTop;
    setTogglingIsTopId(tech.id);
    try {
      const res = await fetch(`/api/admin/pages/technologies/${tech.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isTop: nextIsTop }),
      });
      if (res.ok) {
        setTechnologies((prev) =>
          prev.map((t) => (t.id === tech.id ? { ...t, isTop: nextIsTop } : t))
        );
      }
    } catch (err) {
      console.error('Failed to toggle isTop', err);
    } finally {
      setTogglingIsTopId(null);
    }
  };

  // Status toggle
  const handleStatusToggle = async (tech: AdminTechnologyItem) => {
    const nextStatus = tech.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(tech.id);
    try {
      const res = await fetch(`/api/admin/pages/technologies/${tech.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setTechnologies((prev) =>
          prev.map((t) => (t.id === tech.id ? { ...t, status: nextStatus } : t))
        );
      }
    } catch (err) {
      console.error('Failed to toggle status', err);
    } finally {
      setTogglingStatusId(null);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/admin/pages/technologies/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to delete technology');
        setIsDeleting(false);
        return;
      }

      setTechnologies((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error executing delete');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full">
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Technology</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Manage tech stack specializations, frameworks, libraries, and prominent badge showcases.
          </p>
        </div>
        <Link
          href="/admin/pages/technology/create"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-medium rounded shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Data</span>
        </Link>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Control Bar - Matching Akash Technolabs Screenshot 13 */}
      <div className="bg-white border border-gray-200 rounded mb-4 p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          {/* Records per page */}
          <div className="flex items-center gap-1.5">
            <select
              value={recordsPerPage}
              onChange={(e) => {
                setRecordsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value="sequence">Sequence Number</option>
              <option value="name">Name</option>
              <option value="id">ID</option>
            </select>
          </div>

          {/* Sort Order */}
          <div className="flex items-center gap-1.5">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value="ASC">ASC</option>
              <option value="DESC">DESC</option>
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleReset}
            title="Reset Filters"
            className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded border border-gray-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Table - Matching Screenshot 13: #, Name, Sequence, Is Top?, Action */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-semibold select-none">
                <th className="py-2.5 px-3 border-r border-gray-200 w-12 text-center">#</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[220px]">Name</th>
                <th className="py-2.5 px-3 border-r border-gray-200 w-36">Sequence</th>
                <th className="py-2.5 px-3 border-r border-gray-200 w-28 text-center">Is Top?</th>
                <th className="py-2.5 px-3 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500 bg-white">
                    No technologies registered.
                  </td>
                </tr>
              ) : (
                paginated.map((tech, idx) => {
                  const rowNumber = startIndex + idx + 1;
                  const currentSeq =
                    sequenceInputs[tech.id] !== undefined
                      ? sequenceInputs[tech.id]
                      : tech.sequence;

                  return (
                    <tr key={tech.id} className="hover:bg-gray-50/70 transition-colors">
                      {/* # */}
                      <td className="py-2 px-3 border-r border-gray-200 text-center font-medium text-gray-600">
                        {rowNumber}
                      </td>

                      {/* Name */}
                      <td className="py-2 px-3 border-r border-gray-200 font-medium text-gray-900">
                        <div className="flex items-center gap-2">
                          <span>{tech.name}</span>
                          {tech.isTop && (
                            <span className="px-1.5 py-0.2 bg-amber-50 text-amber-600 border border-amber-200 text-[10px] font-semibold rounded inline-flex items-center gap-0.5">
                              <Sparkles className="w-2.5 h-2.5" />
                              Top
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Sequence Inline Editable Input */}
                      <td className="py-1.5 px-3 border-r border-gray-200">
                        <div className="relative flex items-center">
                          <input
                            type="number"
                            value={currentSeq}
                            onChange={(e) => handleSequenceChange(tech.id, e.target.value)}
                            onBlur={() => handleSequenceSave(tech)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                (e.target as HTMLInputElement).blur();
                              }
                            }}
                            className="w-full max-w-[120px] px-2 py-1 text-xs border border-gray-300 rounded bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                          />
                          {savingSequenceId === tech.id && (
                            <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin absolute right-2" />
                          )}
                        </div>
                      </td>

                      {/* Is Top? Independent Toggle Switch matching Screenshot 13 */}
                      <td className="py-1.5 px-3 border-r border-gray-200 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleIsTop(tech)}
                          disabled={togglingIsTopId === tech.id}
                          title={tech.isTop ? 'Featured in Top Bar' : 'Not in Top Bar'}
                          className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            tech.isTop ? 'bg-[#5cb85c]' : 'bg-[#d9534f]'
                          }`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              tech.isTop ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </td>

                      {/* Action Buttons: Edit, Delete, Switch */}
                      <td className="py-1.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {/* Edit (Blue square button) */}
                          <Link
                            href={`/admin/pages/technology/${tech.id}/edit`}
                            title="Edit"
                            className="w-6 h-6 rounded bg-[#0088cc] hover:bg-[#0077b5] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                          </Link>

                          {/* Delete (Red square button) */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(tech)}
                            title="Delete"
                            className="w-6 h-6 rounded bg-[#d9534f] hover:bg-[#c9302c] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>

                          {/* Status Switch Toggle */}
                          <button
                            type="button"
                            onClick={() => handleStatusToggle(tech)}
                            disabled={togglingStatusId === tech.id}
                            title={`Status: ${tech.status}`}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              tech.status === 'Active' ? 'bg-[#5cb85c]' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                tech.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600 bg-white">
          <div>
            Showing {totalRecords === 0 ? 0 : startIndex + 1} to {endIndex} of {totalRecords} records
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={safePage === 1}
              className="px-2.5 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5 text-xs text-gray-700"
            >
              <ChevronsLeft className="w-3.5 h-3.5" />
              <span>First</span>
            </button>

            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="px-2 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs text-gray-700"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => Math.abs(p - safePage) <= 2 || p === 1 || p === totalPages)
              .map((p, idx, arr) => {
                const prev = arr[idx - 1];
                const showEllipsis = prev && p - prev > 1;

                return (
                  <React.Fragment key={p}>
                    {showEllipsis && <span className="px-1 text-gray-400">...</span>}
                    <button
                      onClick={() => setCurrentPage(p)}
                      className={`min-w-[28px] h-7 px-2 text-xs font-medium rounded border transition-colors ${
                        p === safePage
                          ? 'bg-[#1b4b79] text-white border-[#1b4b79]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  </React.Fragment>
                );
              })}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="px-2 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs text-gray-700"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={safePage === totalPages}
              className="px-2.5 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5 text-xs text-gray-700"
            >
              <span>Last</span>
              <ChevronsRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Confirm Delete</h3>
            <p className="text-xs text-gray-600 mb-4">
              Are you sure you want to delete technology <strong>&ldquo;{deleteTarget.name}&rdquo;</strong>?
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-3 py-1.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-medium flex items-center gap-1.5"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
