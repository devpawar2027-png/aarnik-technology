'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  RotateCcw,
  Eye,
  Edit2,
  Trash2,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Briefcase,
  Users,
} from 'lucide-react';
import type { AdminHiringPosition, FAQItem } from '@/lib/management-types';

interface AdminHiringPositionsManagerProps {
  initialPositions: AdminHiringPosition[];
}

export default function AdminHiringPositionsManager({
  initialPositions,
}: AdminHiringPositionsManagerProps) {
  const [positions, setPositions] = useState<AdminHiringPosition[]>(initialPositions || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [searchName, setSearchName] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState<AdminHiringPosition | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // View modal
  const [viewTarget, setViewTarget] = useState<AdminHiringPosition | null>(null);

  // FAQ Modal
  const [faqModalPosition, setFaqModalPosition] = useState<AdminHiringPosition | null>(null);
  const [faqList, setFaqList] = useState<FAQItem[]>([]);
  const [newFaqQuestion, setNewFaqQuestion] = useState<string>('');
  const [newFaqAnswer, setNewFaqAnswer] = useState<string>('');
  const [isSavingFaq, setIsSavingFaq] = useState<boolean>(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filter
  const filtered = positions.filter((pos) => {
    if (searchName.trim()) {
      const q = searchName.trim().toLowerCase();
      if (!pos.title.toLowerCase().includes(q) && !pos.department.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    let comp = 0;
    if (sortBy === 'sequence') {
      comp = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'name') {
      comp = a.title.localeCompare(b.title);
    } else {
      comp = a.id - b.id;
    }
    return sortOrder === 'ASC' ? comp : -comp;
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
    setSearchName('');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleSequenceChange = (id: number, val: string) => {
    const num = val === '' ? 0 : parseInt(val, 10);
    setSequenceInputs((prev) => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleSequenceSave = async (pos: AdminHiringPosition) => {
    const newSeq = sequenceInputs[pos.id] !== undefined ? sequenceInputs[pos.id] : pos.sequence;
    if (newSeq === pos.sequence) return;

    setSavingSequenceId(pos.id);
    try {
      const res = await fetch(`/api/admin/hiring/positions/${pos.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setPositions((prev) =>
          prev.map((p) => (p.id === pos.id ? { ...p, sequence: newSeq } : p))
        );
      }
    } catch (err) {
      console.error('Failed to update sequence', err);
    } finally {
      setSavingSequenceId(null);
    }
  };

  const handleToggleStatus = async (pos: AdminHiringPosition) => {
    const newStatus = pos.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(pos.id);
    try {
      const res = await fetch(`/api/admin/hiring/positions/${pos.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setPositions((prev) =>
          prev.map((p) => (p.id === pos.id ? { ...p, status: newStatus } : p))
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
      const res = await fetch(`/api/admin/hiring/positions/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete position');
      }
      setPositions((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting hiring position');
    } finally {
      setIsDeleting(false);
    }
  };

  const openFaqModal = (pos: AdminHiringPosition) => {
    setFaqModalPosition(pos);
    setFaqList(pos.faqs ? [...pos.faqs] : []);
    setNewFaqQuestion('');
    setNewFaqAnswer('');
  };

  const handleAddFaq = () => {
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;
    const newId = faqList.length > 0 ? Math.max(...faqList.map((f) => f.id)) + 1 : 1;
    const newFaq: FAQItem = {
      id: newId,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
      sequence: faqList.length + 1,
      status: 'Active',
    };
    setFaqList([...faqList, newFaq]);
    setNewFaqQuestion('');
    setNewFaqAnswer('');
  };

  const handleDeleteFaq = (faqId: number) => {
    setFaqList(faqList.filter((f) => f.id !== faqId));
  };

  const handleSaveFaqs = async () => {
    if (!faqModalPosition) return;
    setIsSavingFaq(true);
    try {
      const res = await fetch(`/api/admin/hiring/positions/${faqModalPosition.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: faqList }),
      });
      if (res.ok) {
        setPositions((prev) =>
          prev.map((p) =>
            p.id === faqModalPosition.id
              ? { ...p, faqs: faqList, faqCount: faqList.length }
              : p
          )
        );
        setFaqModalPosition(null);
      }
    } catch (err) {
      console.error('Failed to save FAQs', err);
    } finally {
      setIsSavingFaq(false);
    }
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen p-4 sm:p-6 text-slate-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Position</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage corporate vacancies, role descriptions, qualifications, and department openings.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/hiring/applications"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded shadow-sm transition-colors"
          >
            <Users className="w-4 h-4 text-slate-500" />
            <span>View Applications</span>
          </Link>
          <Link
            href="/admin/hiring/positions/create"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs sm:text-sm font-semibold rounded shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Data</span>
          </Link>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-800">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter / Search Bar */}
      <div className="bg-white p-3 rounded-t border border-slate-200 border-b-0 shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Records per page */}
          <select
            value={recordsPerPage}
            onChange={(e) => {
              setRecordsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            aria-label="Records per page"
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>

          {/* Sort field */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort by field"
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value="sequence">Sequence Number</option>
            <option value="name">Job Title / Name</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
            aria-label="Sort order direction"
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value="ASC">ASC</option>
            <option value="DESC">DESC</option>
          </select>

          {/* Reset button */}
          <button
            onClick={handleReset}
            className="p-1.5 text-slate-500 hover:text-slate-800 border border-slate-300 rounded hover:bg-slate-50"
            title="Reset Filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Name Search */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Name"
            value={searchName}
            onChange={(e) => {
              setSearchName(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 w-44 sm:w-56"
          />
        </div>
      </div>

      {/* Main Table Matching Screenshot 6 */}
      <div className="bg-white border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
              <th className="py-2.5 px-3 border-r border-slate-200 w-12 text-center">#</th>
              <th className="py-2.5 px-4 border-r border-slate-200 font-bold">Name</th>
              <th className="py-2.5 px-3 border-r border-slate-200 w-36 text-center font-bold">Sequence</th>
              <th className="py-2.5 px-3 border-r border-slate-200 w-28 text-center font-bold">FAQ</th>
              <th className="py-2.5 px-4 text-center font-bold w-36">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-400">
                  No hiring positions found matching criteria.
                </td>
              </tr>
            ) : (
              paginated.map((pos, idx) => {
                const rowNumber = startIndex + idx + 1;
                const currentSeqValue =
                  sequenceInputs[pos.id] !== undefined ? sequenceInputs[pos.id] : pos.sequence;
                const faqCount = pos.faqs?.length || pos.faqCount || 0;

                return (
                  <tr key={pos.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* # */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-center font-medium text-slate-600">
                      {rowNumber}
                    </td>

                    {/* Name */}
                    <td className="py-2.5 px-4 border-r border-slate-200">
                      <Link
                        href={`/admin/hiring/positions/${pos.id}/edit`}
                        className="text-[#007bff] font-semibold hover:underline block"
                      >
                        {pos.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                        <span className="text-slate-500 font-medium">{pos.department}</span>
                        <span>•</span>
                        <span>{pos.experienceLevel}</span>
                        <span>•</span>
                        <span className="text-blue-600 font-medium">
                          {pos.applicationCount || 0} Applicants
                        </span>
                      </div>
                    </td>

                    {/* Sequence */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-center">
                      <div className="inline-flex items-center gap-1 justify-center">
                        <input
                          type="number"
                          value={currentSeqValue}
                          onChange={(e) => handleSequenceChange(pos.id, e.target.value)}
                          onBlur={() => handleSequenceSave(pos)}
                          className="w-16 border border-slate-300 rounded px-2 py-1 text-center font-medium text-slate-700 text-xs focus:outline-none focus:border-blue-500"
                        />
                        {savingSequenceId === pos.id && (
                          <Loader2 className="w-3 h-3 animate-spin text-blue-500" />
                        )}
                      </div>
                    </td>

                    {/* FAQ */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-center">
                      <button
                        onClick={() => openFaqModal(pos)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-slate-300 rounded text-slate-700 hover:bg-slate-100 text-xs font-medium"
                      >
                        <Edit2 className="w-3 h-3 text-slate-600" />
                        <span>({faqCount})</span>
                      </button>
                    </td>

                    {/* Action */}
                    <td className="py-2.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {/* View Button */}
                        <button
                          onClick={() => setViewTarget(pos)}
                          className="p-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white rounded transition-colors"
                          title="View Position Details"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        {/* Edit Button */}
                        <Link
                          href={`/admin/hiring/positions/${pos.id}/edit`}
                          className="p-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white rounded transition-colors"
                          title="Edit Position"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>

                        {/* Delete Button */}
                        <button
                          onClick={() => setDeleteTarget(pos)}
                          className="p-1.5 bg-[#dc3545] hover:bg-[#c82333] text-white rounded transition-colors"
                          title="Delete Position"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Active/Inactive Switch */}
                        <button
                          onClick={() => handleToggleStatus(pos)}
                          disabled={togglingStatusId === pos.id}
                          className={`relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ml-1 ${
                            pos.status === 'Active' ? 'bg-[#28a745]' : 'bg-[#dc3545]'
                          }`}
                          title={`Toggle Status (Currently ${pos.status})`}
                        >
                          <span
                            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                              pos.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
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

      {/* Pagination Footer */}
      <div className="bg-white p-3 rounded-b border border-slate-200 border-t-0 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
        <div>
          Showing {totalRecords === 0 ? 0 : startIndex + 1} to {endIndex} of {totalRecords} entries
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={safePage === 1}
            className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5"
            title="First Page"
          >
            <ChevronsLeft className="w-3.5 h-3.5" />
            <span>First</span>
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5"
            title="Previous Page"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
            .map((pageNum, index, arr) => (
              <React.Fragment key={pageNum}>
                {index > 0 && arr[index - 1] !== pageNum - 1 && (
                  <span className="px-1 text-slate-400">...</span>
                )}
                <button
                  onClick={() => setCurrentPage(pageNum)}
                  className={`px-3 py-1 rounded text-xs font-semibold ${
                    safePage === pageNum
                      ? 'bg-[#007bff] text-white'
                      : 'border border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {pageNum}
                </button>
              </React.Fragment>
            ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5"
            title="Next Page"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={safePage === totalPages}
            className="px-2 py-1 border border-slate-300 rounded hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5"
            title="Last Page"
          >
            <span>Last</span>
            <ChevronsRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* VIEW MODAL */}
      {viewTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-5 relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <h3 className="font-bold text-slate-900 text-base">Position Details</h3>
              <button
                onClick={() => setViewTarget(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs text-slate-700">
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Position Title:</span>
                <span className="font-bold text-slate-900">{viewTarget.title}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Department:</span>
                <span className="font-semibold text-blue-600">{viewTarget.department}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Location:</span>
                <span>{viewTarget.location}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Type / Experience:</span>
                <span>{viewTarget.type} • {viewTarget.experienceLevel}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Salary Range:</span>
                <span className="font-semibold text-emerald-600">{viewTarget.salaryRange}</span>
              </div>
              <div className="flex justify-between py-1 border-b">
                <span className="font-semibold text-slate-500">Total Applicants:</span>
                <Link
                  href="/admin/hiring/applications"
                  className="font-bold text-blue-600 hover:underline"
                >
                  {viewTarget.applicationCount || 0} candidate(s)
                </Link>
              </div>
              <div className="py-1">
                <span className="font-semibold text-slate-500 block mb-1">Description:</span>
                <p className="bg-slate-50 p-2.5 rounded border text-slate-600 leading-relaxed">
                  {viewTarget.description || 'No detailed description.'}
                </p>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Link
                href={`/admin/hiring/positions/${viewTarget.id}/edit`}
                className="px-3 py-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white rounded text-xs font-semibold"
              >
                Edit Position
              </Link>
              <button
                onClick={() => setViewTarget(null)}
                className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-sm w-full p-5">
            <h3 className="font-bold text-slate-900 text-sm mb-2">Delete Position?</h3>
            <p className="text-xs text-slate-600 mb-4">
              Are you sure you want to permanently delete opening{' '}
              <strong className="text-slate-900">{deleteTarget.title}</strong>?
            </p>
            <div className="flex justify-end gap-2 text-xs">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={isDeleting}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={isDeleting}
                className="px-3 py-1.5 bg-[#dc3545] hover:bg-[#c82333] text-white rounded font-medium flex items-center gap-1.5"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FAQ MODAL */}
      {faqModalPosition && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-5 relative max-h-[85vh] flex flex-col">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Manage FAQs — {faqModalPosition.title}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {faqList.length} FAQs currently defined for this career opening
                </p>
              </div>
              <button
                onClick={() => setFaqModalPosition(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* List of current FAQs */}
            <div className="flex-1 overflow-y-auto py-3 space-y-2.5">
              {faqList.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6">
                  No FAQs added yet for this position.
                </p>
              ) : (
                faqList.map((faq, index) => (
                  <div
                    key={faq.id || index}
                    className="p-2.5 bg-slate-50 rounded border border-slate-200 text-xs flex justify-between items-start gap-2"
                  >
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-800">Q: {faq.question}</p>
                      <p className="text-slate-600 text-[11px]">A: {faq.answer}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteFaq(faq.id)}
                      className="text-red-500 hover:text-red-700 p-1 flex-shrink-0"
                      title="Remove FAQ"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}

              {/* Add New FAQ Input */}
              <div className="pt-2 border-t border-slate-200 space-y-2">
                <p className="font-semibold text-xs text-slate-700">Add New FAQ:</p>
                <input
                  type="text"
                  placeholder="Question (e.g. What tools are used in this role?)"
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
                />
                <textarea
                  placeholder="Answer"
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  rows={2}
                  className="w-full border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-700 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleAddFaq}
                  disabled={!newFaqQuestion.trim() || !newFaqAnswer.trim()}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-900 text-white rounded text-xs font-semibold disabled:opacity-40"
                >
                  + Add to List
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-200 flex justify-end gap-2 text-xs">
              <button
                onClick={() => setFaqModalPosition(null)}
                className="px-3 py-1.5 border border-slate-300 rounded text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveFaqs}
                disabled={isSavingFaq}
                className="px-4 py-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white rounded font-medium flex items-center gap-1.5"
              >
                {isSavingFaq && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Save All FAQs</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
