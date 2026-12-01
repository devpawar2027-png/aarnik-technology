'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  RotateCcw,
  Eye,
  Trash2,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  FileText,
  Mail,
  Phone,
  Briefcase,
  Calendar,
  DollarSign,
  User,
  CheckCircle,
} from 'lucide-react';
import type { AdminCareerApplication, AdminHiringPosition } from '@/lib/management-types';

interface AdminCareerApplicationsManagerProps {
  initialApplications: AdminCareerApplication[];
  positions: AdminHiringPosition[];
}

export default function AdminCareerApplicationsManager({
  initialApplications,
  positions,
}: AdminCareerApplicationsManagerProps) {
  const [applications, setApplications] = useState<AdminCareerApplication[]>(
    initialApplications || []
  );
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [selectedPosition, setSelectedPosition] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Status updating inline
  const [updatingStatusId, setUpdatingStatusId] = useState<number | null>(null);

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState<AdminCareerApplication | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // View modal
  const [viewTarget, setViewTarget] = useState<AdminCareerApplication | null>(null);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Filter
  const filtered = applications.filter((app) => {
    if (selectedPosition !== 'All') {
      const posMatch =
        app.jobTitle?.toLowerCase() === selectedPosition.toLowerCase() ||
        String(app.jobId) === selectedPosition;
      if (!posMatch) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const match =
        app.applicantName.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.phone.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Sort descending by id or date
  const sorted = [...filtered].sort((a, b) => b.id - a.id);

  // Pagination
  const totalRecords = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * recordsPerPage;
  const endIndex = Math.min(startIndex + recordsPerPage, totalRecords);
  const paginated = sorted.slice(startIndex, endIndex);

  const handleReset = () => {
    setRecordsPerPage(20);
    setSelectedPosition('All');
    setSearchQuery('');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleStatusChange = async (appId: number, newStatus: string) => {
    setUpdatingStatusId(appId);
    try {
      const res = await fetch(`/api/admin/hiring/applications/${appId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to update status');
      }

      setApplications((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, status: newStatus } : a))
      );
      if (viewTarget && viewTarget.id === appId) {
        setViewTarget((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Error updating status');
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/hiring/applications/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete application');
      }
      setApplications((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting application');
    } finally {
      setIsDeleting(false);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Selected':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Shortlisted':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Under Review':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen p-4 sm:p-6 text-slate-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <Link href="/admin" className="hover:underline">Admin</Link>
            <span>/</span>
            <Link href="/admin/hiring/positions" className="hover:underline">Hiring</Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">View Application</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            View Application
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage incoming candidate job applications, resume reviews, salary expectations, and candidate hiring statuses.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/hiring/positions"
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold rounded shadow-sm transition-colors"
          >
            <Briefcase className="w-4 h-4 text-slate-500" />
            <span>Manage Positions</span>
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

          {/* Position Filter */}
          <select
            value={selectedPosition}
            onChange={(e) => {
              setSelectedPosition(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by position"
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 text-xs focus:outline-none focus:border-blue-500"
          >
            <option value="All">All Position</option>
            {positions.map((p) => (
              <option key={p.id} value={p.title}>
                {p.title}
              </option>
            ))}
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

        {/* Search */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search Name / Email / Phone"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 w-52 sm:w-64"
          />
        </div>
      </div>

      {/* Main Table Matching Screenshot 7: 14 Columns */}
      <div className="bg-white border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs whitespace-nowrap">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[10px]">
              <th className="py-2.5 px-2.5 border-r border-slate-200 w-10 text-center">#</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Added Time</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Position</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Name</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Email</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Number</th>
              <th className="py-2.5 px-2.5 border-r border-slate-200">Experience</th>
              <th className="py-2.5 px-2.5 border-r border-slate-200">Notice Period</th>
              <th className="py-2.5 px-3 border-r border-slate-200">Reason For Change</th>
              <th className="py-2.5 px-2.5 border-r border-slate-200">Current Salary</th>
              <th className="py-2.5 px-2.5 border-r border-slate-200">Expected Salary</th>
              <th className="py-2.5 px-3 border-r border-slate-200 text-center">File</th>
              <th className="py-2.5 px-3 border-r border-slate-200 text-center">Status</th>
              <th className="py-2.5 px-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-700 text-[11px]">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={14} className="py-8 text-center text-slate-400">
                  No candidate applications found matching criteria.
                </td>
              </tr>
            ) : (
              paginated.map((item, idx) => {
                const rowNumber = startIndex + idx + 1;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* # */}
                    <td className="py-2.5 px-2.5 border-r border-slate-200 text-center font-medium text-slate-600">
                      {rowNumber}
                    </td>

                    {/* Added Time */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-slate-600">
                      {item.displayDate}
                    </td>

                    {/* Position */}
                    <td className="py-2.5 px-3 border-r border-slate-200 font-semibold text-slate-800">
                      {item.jobTitle}
                    </td>

                    {/* Name */}
                    <td className="py-2.5 px-3 border-r border-slate-200 font-bold text-slate-900">
                      <button
                        onClick={() => setViewTarget(item)}
                        className="text-left text-[#007bff] hover:underline"
                      >
                        {item.applicantName}
                      </button>
                    </td>

                    {/* Email */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-slate-600 font-mono text-[10px]">
                      {item.email}
                    </td>

                    {/* Number */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-slate-700 font-mono">
                      {item.phone}
                    </td>

                    {/* Experience */}
                    <td className="py-2.5 px-2.5 border-r border-slate-200 text-slate-700">
                      {item.experience}
                    </td>

                    {/* Notice Period */}
                    <td className="py-2.5 px-2.5 border-r border-slate-200 text-slate-700">
                      {item.noticePeriod}
                    </td>

                    {/* Reason For Change */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-slate-600 max-w-xs truncate" title={item.reasonForChange}>
                      {item.reasonForChange}
                    </td>

                    {/* Current Salary */}
                    <td className="py-2.5 px-2.5 border-r border-slate-200 text-slate-700">
                      ₹{item.currentSalary}
                    </td>

                    {/* Expected Salary */}
                    <td className="py-2.5 px-2.5 border-r border-slate-200 font-semibold text-slate-900">
                      ₹{item.expectedSalary}
                    </td>

                    {/* File / Resume */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-center">
                      <a
                        href={item.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded font-bold text-[10px] transition-colors"
                        title="Download / View Resume"
                      >
                        <FileText className="w-3 h-3 text-red-500" />
                        <span>Resume</span>
                      </a>
                    </td>

                    {/* Status Dropdown */}
                    <td className="py-2.5 px-3 border-r border-slate-200 text-center">
                      <div className="inline-flex items-center gap-1">
                        <select
                          value={item.status}
                          onChange={(e) => handleStatusChange(item.id, e.target.value)}
                          disabled={updatingStatusId === item.id}
                          aria-label={`Status for applicant ${item.applicantName}`}
                          className={`text-[10px] font-bold px-2 py-1 rounded border focus:outline-none cursor-pointer ${getStatusBadgeClass(
                            item.status
                          )}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                        {updatingStatusId === item.id && (
                          <Loader2 className="w-3 h-3 animate-spin text-blue-500" />
                        )}
                      </div>
                    </td>

                    {/* Action */}
                    <td className="py-2.5 px-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setViewTarget(item)}
                          className="p-1.5 bg-[#17a2b8] hover:bg-[#138496] text-white rounded transition-colors"
                          title="View Candidate Profile"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="p-1.5 bg-[#dc3545] hover:bg-[#c82333] text-white rounded transition-colors"
                          title="Delete Application"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

      {/* VIEW / CANDIDATE PROFILE MODAL */}
      {viewTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-5 relative max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-900 text-base">Candidate Application</h3>
                <p className="text-xs text-slate-500">{viewTarget.jobTitle} • {viewTarget.displayDate}</p>
              </div>
              <button
                onClick={() => setViewTarget(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded border border-slate-200 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{viewTarget.applicantName}</h4>
                  <div className="flex items-center gap-3 text-slate-500 mt-1">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3 h-3 text-slate-400" />
                      {viewTarget.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3 h-3 text-slate-400" />
                      {viewTarget.phone}
                    </span>
                  </div>
                </div>
                <a
                  href={viewTarget.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-bold text-xs flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2 py-1 border-b">
                <div>
                  <span className="text-slate-500 font-semibold block text-[11px]">Experience:</span>
                  <span className="font-bold text-slate-900">{viewTarget.experience}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block text-[11px]">Notice Period:</span>
                  <span className="font-bold text-slate-900">{viewTarget.noticePeriod}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 py-1 border-b">
                <div>
                  <span className="text-slate-500 font-semibold block text-[11px]">Current Salary:</span>
                  <span className="font-bold text-slate-900">₹{viewTarget.currentSalary}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-semibold block text-[11px]">Expected Salary:</span>
                  <span className="font-bold text-emerald-600">₹{viewTarget.expectedSalary}</span>
                </div>
              </div>

              <div className="py-1 border-b">
                <span className="text-slate-500 font-semibold block mb-0.5 text-[11px]">Reason for Change:</span>
                <p className="bg-slate-50 p-2 rounded text-slate-700 italic">
                  {viewTarget.reasonForChange}
                </p>
              </div>

              <div className="py-2">
                <span className="text-slate-700 font-semibold block mb-1.5">Update Recruitment Status:</span>
                <div className="flex flex-wrap gap-2">
                  {['Pending', 'Under Review', 'Shortlisted', 'Selected', 'Rejected'].map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(viewTarget.id, st)}
                      className={`px-3 py-1 rounded text-xs font-bold transition-all border ${
                        viewTarget.status === st
                          ? 'bg-[#007bff] text-white border-[#007bff] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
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
            <h3 className="font-bold text-slate-900 text-sm mb-2">Delete Career Application?</h3>
            <p className="text-xs text-slate-600 mb-4">
              Are you sure you want to permanently delete application submitted by{' '}
              <strong className="text-slate-900">{deleteTarget.applicantName}</strong> for{' '}
              <strong className="text-slate-900">{deleteTarget.jobTitle}</strong>?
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
    </div>
  );
}
