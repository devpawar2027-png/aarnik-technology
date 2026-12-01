'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  RotateCcw,
  Edit2,
  Trash2,
  Eye,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
} from 'lucide-react';
import type { AdminSliderItem } from '@/lib/management-types';

interface AdminSliderManagerProps {
  initialSliders: AdminSliderItem[];
}

export default function AdminSliderManager({ initialSliders }: AdminSliderManagerProps) {
  const [sliders, setSliders] = useState<AdminSliderItem[]>(initialSliders || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC'); // Akash default is DESC for slider
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);

  // Delete target & state
  const [deleteTarget, setDeleteTarget] = useState<AdminSliderItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Lightbox preview modal
  const [previewSlider, setPreviewSlider] = useState<AdminSliderItem | null>(null);

  // Sorting
  const sorted = [...sliders].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      comparison = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'title') {
      comparison = a.title.localeCompare(b.title);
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
    setSortOrder('DESC');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleSequenceChange = (id: number, val: string) => {
    const num = val === '' ? 0 : parseInt(val, 10);
    setSequenceInputs((prev) => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleSequenceSave = async (slider: AdminSliderItem) => {
    const newSeq = sequenceInputs[slider.id] !== undefined ? sequenceInputs[slider.id] : slider.sequence;
    if (newSeq === slider.sequence) return;

    setSavingSequenceId(slider.id);
    try {
      const res = await fetch(`/api/admin/slider/${slider.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setSliders((prev) =>
          prev.map((s) => (s.id === slider.id ? { ...s, sequence: newSeq } : s))
        );
      }
    } catch (err) {
      console.error('Failed to update sequence', err);
    } finally {
      setSavingSequenceId(null);
    }
  };

  const handleStatusToggle = async (slider: AdminSliderItem) => {
    const nextStatus = slider.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(slider.id);
    try {
      const res = await fetch(`/api/admin/slider/${slider.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setSliders((prev) =>
          prev.map((s) => (s.id === slider.id ? { ...s, status: nextStatus } : s))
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
      const res = await fetch(`/api/admin/slider/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to delete slider item');
        setIsDeleting(false);
        return;
      }

      setSliders((prev) => prev.filter((s) => s.id !== deleteTarget.id));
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
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Slider</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Manage homepage visual hero carousels, action prompts, and primary campaign banners.
          </p>
        </div>
        <Link
          href="/admin/slider/create"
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

      {/* Control Bar - Matching Akash Technolabs Screenshot 3 */}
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
              <option value="title">Title</option>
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
              <option value="DESC">DESC</option>
              <option value="ASC">ASC</option>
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

      {/* Main Table - Matching Screenshot 3: #, Image, Sequence, Title, Button Text, Button Link, Action */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-semibold select-none">
                <th className="py-2.5 px-3 border-r border-gray-200 w-12 text-center">#</th>
                <th className="py-2.5 px-3 border-r border-gray-200 w-28 text-center">Image</th>
                <th className="py-2.5 px-3 border-r border-gray-200 w-32">Sequence</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[200px]">Title</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[120px]">Button Text</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[140px]">Button Link</th>
                <th className="py-2.5 px-3 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-500 bg-white">
                    No slider banners found.
                  </td>
                </tr>
              ) : (
                paginated.map((slider, idx) => {
                  const rowNumber = startIndex + idx + 1;
                  const currentSeq =
                    sequenceInputs[slider.id] !== undefined
                      ? sequenceInputs[slider.id]
                      : slider.sequence;

                  return (
                    <tr key={slider.id} className="hover:bg-gray-50/70 transition-colors">
                      {/* # */}
                      <td className="py-2 px-3 border-r border-gray-200 text-center font-medium text-gray-600">
                        {rowNumber}
                      </td>

                      {/* Image Thumbnail */}
                      <td className="py-1.5 px-3 border-r border-gray-200 text-center">
                        <button
                          type="button"
                          onClick={() => setPreviewSlider(slider)}
                          className="relative inline-block w-20 h-11 rounded border border-gray-200 overflow-hidden bg-gray-100 hover:ring-2 hover:ring-[#0088cc] transition-all group"
                          title="Click to preview slide"
                        >
                          <img
                            src={slider.imageUrl}
                            alt={slider.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Eye className="w-3.5 h-3.5 text-white" />
                          </div>
                        </button>
                      </td>

                      {/* Sequence Inline Editable Input */}
                      <td className="py-1.5 px-3 border-r border-gray-200">
                        <div className="relative flex items-center">
                          <input
                            type="number"
                            value={currentSeq}
                            onChange={(e) => handleSequenceChange(slider.id, e.target.value)}
                            onBlur={() => handleSequenceSave(slider)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                (e.target as HTMLInputElement).blur();
                              }
                            }}
                            className="w-full max-w-[100px] px-2 py-1 text-xs border border-gray-300 rounded bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                          />
                          {savingSequenceId === slider.id && (
                            <Loader2 className="w-3.5 h-3.5 text-blue-500 animate-spin absolute right-2" />
                          )}
                        </div>
                      </td>

                      {/* Title */}
                      <td className="py-2 px-3 border-r border-gray-200 font-medium text-gray-900">
                        <div>{slider.title}</div>
                        {slider.subtitle && (
                          <div className="text-[11px] text-gray-500 font-normal truncate max-w-xs">
                            {slider.subtitle}
                          </div>
                        )}
                      </td>

                      {/* Button Text */}
                      <td className="py-2 px-3 border-r border-gray-200 text-gray-700">
                        {slider.buttonText || '-'}
                      </td>

                      {/* Button Link */}
                      <td className="py-2 px-3 border-r border-gray-200 text-gray-600">
                        {slider.buttonLink ? (
                          <a
                            href={slider.buttonLink}
                            target="_blank"
                            rel="noreferrer"
                            className="text-[#0088cc] hover:underline inline-flex items-center gap-1 font-medium"
                          >
                            <span className="truncate max-w-[150px]">{slider.buttonLink}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        ) : (
                          '-'
                        )}
                      </td>

                      {/* Action Buttons: Edit, Delete, Switch */}
                      <td className="py-1.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {/* Edit (Blue square button) */}
                          <Link
                            href={`/admin/slider/${slider.id}/edit`}
                            title="Edit"
                            className="w-6 h-6 rounded bg-[#0088cc] hover:bg-[#0077b5] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                          </Link>

                          {/* Delete (Red square button) */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(slider)}
                            title="Delete"
                            className="w-6 h-6 rounded bg-[#d9534f] hover:bg-[#c9302c] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>

                          {/* Status Switch Toggle */}
                          <button
                            type="button"
                            onClick={() => handleStatusToggle(slider)}
                            disabled={togglingStatusId === slider.id}
                            title={`Status: ${slider.status}`}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              slider.status === 'Active' ? 'bg-[#5cb85c]' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                slider.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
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

      {/* Slide Lightbox Preview Modal */}
      {previewSlider && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg overflow-hidden max-w-3xl w-full shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
              <div>
                <h3 className="text-sm font-semibold text-gray-800">{previewSlider.title}</h3>
                <span className="text-xs text-gray-500">{previewSlider.subtitle}</span>
              </div>
              <button
                onClick={() => setPreviewSlider(null)}
                className="text-gray-400 hover:text-gray-600 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-gray-900 flex flex-col items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={previewSlider.imageUrl}
                alt={previewSlider.title}
                className="max-h-[50vh] max-w-full object-contain rounded mb-3"
              />
              <div className="text-center text-white px-4">
                <h4 className="text-base font-bold">{previewSlider.title}</h4>
                <p className="text-xs text-gray-300 mt-1 max-w-md mx-auto">{previewSlider.description}</p>
                <div className="mt-3">
                  <span className="inline-block px-4 py-1.5 bg-[#0088cc] text-white text-xs font-semibold rounded">
                    {previewSlider.buttonText || 'Learn More'}
                  </span>
                </div>
              </div>
            </div>
            <div className="px-4 py-3 bg-gray-50 flex items-center justify-between text-xs text-gray-600">
              <span>Sequence: <strong>{previewSlider.sequence}</strong> | Status: <strong>{previewSlider.status}</strong></span>
              <button
                onClick={() => setPreviewSlider(null)}
                className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 rounded text-gray-700 font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Confirm Delete</h3>
            <p className="text-xs text-gray-600 mb-4">
              Are you sure you want to delete the slide <strong>&ldquo;{deleteTarget.title}&rdquo;</strong>?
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
