'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  RotateCcw,
  Edit2,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
} from 'lucide-react';
import type { AdminAboutSection } from '@/lib/management-types';

interface AdminAboutManagerProps {
  initialSections: AdminAboutSection[];
}

export default function AdminAboutManager({ initialSections }: AdminAboutManagerProps) {
  const [sections, setSections] = useState<AdminAboutSection[]>(initialSections || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('id');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sorting
  const sorted = [...sections].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'for') {
      comparison = a.for.localeCompare(b.for);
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
    setSortBy('id');
    setSortOrder('ASC');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleStatusToggle = async (section: AdminAboutSection) => {
    const nextStatus = section.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(section.id);
    try {
      const res = await fetch(`/api/admin/pages/about/${section.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setSections((prev) =>
          prev.map((s) => (s.id === section.id ? { ...s, status: nextStatus } : s))
        );
      }
    } catch (err) {
      console.error('Failed to toggle status', err);
    } finally {
      setTogglingStatusId(null);
    }
  };

  return (
    <div className="w-full">
      {/* Page Title - Notice from Screenshot 10: No "+ Add Data" button because About Page is a protected singleton */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">About</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Manage corporate profile, mission, vision, history, and core company values.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/about"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-white hover:bg-gray-50 border border-gray-300 text-xs font-semibold text-gray-700 shadow-2xs transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0B3D91]" />
            <span>View Live Page</span>
          </Link>
          <Link
            href="/admin/pages/about/1/edit"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#0088cc] hover:bg-[#0077b5] text-xs font-semibold text-white shadow-2xs transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit About Page</span>
          </Link>
        </div>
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

      {/* Control Bar - Matching Akash Technolabs Screenshot 10 */}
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
              <option value="id">Sequence Number</option>
              <option value="for">For</option>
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

      {/* Main Table - Matching Screenshot 10: #, For, Action (Edit + Switch, NO Delete button) */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-semibold select-none">
                <th className="py-2.5 px-3 border-r border-gray-200 w-12 text-center">#</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[280px]">For</th>
                <th className="py-2.5 px-3 w-28 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-8 text-center text-gray-500 bg-white">
                    No about page sections found.
                  </td>
                </tr>
              ) : (
                paginated.map((section, idx) => {
                  const rowNumber = startIndex + idx + 1;

                  return (
                    <tr key={section.id} className="hover:bg-gray-50/70 transition-colors">
                      {/* # */}
                      <td className="py-2 px-3 border-r border-gray-200 text-center font-medium text-gray-600">
                        {rowNumber}
                      </td>

                      {/* For (e.g. Industry Server) */}
                      <td className="py-2 px-3 border-r border-gray-200 font-medium text-gray-900">
                        <div className="text-xs font-semibold text-gray-800">{section.for}</div>
                        <div className="text-[11px] text-gray-500 font-normal truncate max-w-lg mt-0.5">
                          {section.heading}
                        </div>
                      </td>

                      {/* Action: Blue Edit button + Status Switch. Note: Protected from deletion! */}
                      <td className="py-1.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-2">
                          {/* Edit (Blue square button) */}
                          <Link
                            href={`/admin/pages/about/${section.id}/edit`}
                            title="Edit About Page"
                            className="w-6 h-6 rounded bg-[#0088cc] hover:bg-[#0077b5] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                          </Link>

                          {/* Status Switch Toggle */}
                          <button
                            type="button"
                            onClick={() => handleStatusToggle(section)}
                            disabled={togglingStatusId === section.id}
                            title={`Status: ${section.status}`}
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                              section.status === 'Active' ? 'bg-[#5cb85c]' : 'bg-gray-300'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                                section.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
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

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`min-w-[28px] h-7 px-2 text-xs font-medium rounded border transition-colors ${
                  p === safePage
                    ? 'bg-[#1b4b79] text-white border-[#1b4b79]'
                    : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {p}
              </button>
            ))}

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
    </div>
  );
}
