'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Filter,
  Download,
  FileText,
  ExternalLink,
  CheckCircle2,
  Clock,
  User,
  GraduationCap,
  Calendar,
  X,
  Trash2,
  Mail,
  Phone,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { InternshipApplicationData } from '@/lib/types';

interface Props {
  initialApplications: InternshipApplicationData[];
}

export default function AdminInternshipApplicationsManager({ initialApplications }: Props) {
  const [applications, setApplications] = useState<InternshipApplicationData[]>(initialApplications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedApp, setSelectedApp] = useState<InternshipApplicationData | null>(null);
  const [editingNotes, setEditingNotes] = useState<string>('');
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  // Filtered
  const filtered = applications.filter((app) => {
    if (searchTerm.trim() !== '') {
      const q = searchTerm.toLowerCase();
      const matchesName = app.fullName.toLowerCase().includes(q);
      const matchesEmail = app.email.toLowerCase().includes(q);
      const matchesCollege = app.college.toLowerCase().includes(q);
      const matchesInternship = app.internship?.title?.toLowerCase().includes(q);
      if (!matchesName && !matchesEmail && !matchesCollege && !matchesInternship) return false;
    }
    if (statusFilter !== 'all') {
      if (app.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    }
    return true;
  });

  // Status changer
  const handleStatusChange = async (id: number, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/internship-applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
        );
        if (selectedApp && selectedApp.id === id) {
          setSelectedApp({ ...selectedApp, status: newStatus });
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingId(null);
    }
  };

  // Save notes
  const handleSaveNotes = async () => {
    if (!selectedApp) return;
    try {
      const res = await fetch(`/api/admin/internship-applications/${selectedApp.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminNotes: editingNotes }),
      });
      if (res.ok) {
        setApplications((prev) =>
          prev.map((a) => (a.id === selectedApp.id ? { ...a, adminNotes: editingNotes } : a))
        );
        setSelectedApp({ ...selectedApp, adminNotes: editingNotes });
      }
    } catch (e) {
      console.error(e);
    }
  };

  // CSV Export function
  const exportToCSV = () => {
    if (applications.length === 0) return;

    const headers = [
      'Application ID',
      'Candidate Name',
      'Email',
      'Phone',
      'Applied Internship',
      'College',
      'Qualification',
      'Course',
      'Graduation Year',
      'Skills',
      'Status',
      'Resume URL',
      'Submission Date',
    ];

    const rows = filtered.map((a) => [
      a.id,
      `"${a.fullName.replace(/"/g, '""')}"`,
      a.email,
      a.phone,
      `"${(a.internship?.title || '').replace(/"/g, '""')}"`,
      `"${a.college.replace(/"/g, '""')}"`,
      a.qualification,
      `"${a.course.replace(/"/g, '""')}"`,
      a.graduationYear,
      `"${a.skills.replace(/"/g, '""')}"`,
      a.status,
      `"${(a.resume || '').substring(0, 100)}"`,
      a.createdAt.substring(0, 10),
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `aarnik_internship_applications_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Internship Candidate Applications ({applications.length})
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Review applicant resumes, update recruitment status, add internal notes, and export data.
          </p>
        </div>

        <button
          onClick={exportToCSV}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-md inline-flex items-center self-start sm:self-auto"
        >
          <Download className="w-4 h-4 mr-1.5" />
          <span>Export to CSV ({filtered.length})</span>
        </button>
      </div>

      {/* Filter and Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden space-y-4">
        {/* Controls */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search candidate, email, college..."
              className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-xs text-slate-400 font-medium">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            >
              <option value="all">All Applications</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Applications Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase tracking-wider border-b border-slate-200">
                <th className="p-4 font-bold">Candidate</th>
                <th className="p-4 font-bold">Applied Opportunity</th>
                <th className="p-4 font-bold">College & Degree</th>
                <th className="p-4 font-bold">Applied Date</th>
                <th className="p-4 font-bold">Resume Link</th>
                <th className="p-4 font-bold">Status</th>
                <th className="p-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filtered.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-bold text-slate-900">
                    <div>{app.fullName}</div>
                    <div className="text-[11px] text-slate-500 font-normal">
                      {app.email} &bull; {app.phone}
                    </div>
                  </td>

                  <td className="p-4 font-semibold text-[#0B3D91]">
                    {app.internship?.title || `Internship #${app.internshipId}`}
                  </td>

                  <td className="p-4">
                    <div className="font-medium text-slate-800">{app.college}</div>
                    <div className="text-[11px] text-slate-400">
                      {app.qualification} ({app.graduationYear})
                    </div>
                  </td>

                  <td className="p-4 text-slate-500">
                    {app.createdAt ? app.createdAt.substring(0, 10) : 'Recent'}
                  </td>

                  <td className="p-4">
                    {app.resume ? (
                      <a
                        href={app.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs font-bold text-[#EF4444] hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5 mr-1" />
                        <span>View Resume</span>
                        <ExternalLink className="w-3 h-3 ml-1" />
                      </a>
                    ) : (
                      <span className="text-slate-400">No file</span>
                    )}
                  </td>

                  <td className="p-4">
                    <select
                      value={app.status}
                      disabled={updatingId === app.id}
                      onChange={(e) => handleStatusChange(app.id, e.target.value)}
                      className={`text-[11px] font-bold px-2 py-1 rounded-lg border focus:outline-none ${
                        app.status === 'Selected'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : app.status === 'Shortlisted'
                          ? 'bg-blue-50 text-[#0B3D91] border-blue-300'
                          : app.status === 'Under Review'
                          ? 'bg-purple-50 text-purple-700 border-purple-300'
                          : app.status === 'Rejected'
                          ? 'bg-red-50 text-red-700 border-red-300'
                          : 'bg-amber-50 text-amber-700 border-amber-300'
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>

                  <td className="p-4 text-right">
                    <button
                      onClick={() => {
                        setSelectedApp(app);
                        setEditingNotes(app.adminNotes || '');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white font-bold text-[11px] transition-colors"
                    >
                      Details & Notes
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Detail & Internal Notes Drawer / Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B3D91]">
                Candidate Profile
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                {selectedApp.fullName}
              </h3>
              <p className="text-xs text-slate-500">
                Applied for <strong>{selectedApp.internship?.title}</strong>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div>
                <span className="text-slate-400 font-semibold block">Email:</span>
                <span className="text-slate-900 font-medium break-all">{selectedApp.email}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block">Phone:</span>
                <span className="text-slate-900 font-medium">{selectedApp.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block">College:</span>
                <span className="text-slate-900 font-medium">{selectedApp.college}</span>
              </div>
              <div>
                <span className="text-slate-400 font-semibold block">Degree & Year:</span>
                <span className="text-slate-900 font-medium">{selectedApp.qualification} ({selectedApp.graduationYear})</span>
              </div>
              <div className="col-span-2">
                <span className="text-slate-400 font-semibold block">Technical Skills:</span>
                <span className="text-slate-900 font-medium">{selectedApp.skills}</span>
              </div>
              {selectedApp.portfolioUrl && (
                <div className="col-span-2">
                  <span className="text-slate-400 font-semibold block">GitHub / Portfolio:</span>
                  <a
                    href={selectedApp.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B3D91] font-bold hover:underline break-all"
                  >
                    {selectedApp.portfolioUrl}
                  </a>
                </div>
              )}
              {selectedApp.linkedInUrl && (
                <div className="col-span-2">
                  <span className="text-slate-400 font-semibold block">LinkedIn:</span>
                  <a
                    href={selectedApp.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0B3D91] font-bold hover:underline break-all"
                  >
                    {selectedApp.linkedInUrl}
                  </a>
                </div>
              )}
            </div>

            {/* Candidate Cover Message */}
            {selectedApp.message && (
              <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-xs text-slate-700 space-y-1">
                <span className="font-bold text-[#0B3D91] block">Candidate Statement:</span>
                <p className="italic leading-relaxed">&quot;{selectedApp.message}&quot;</p>
              </div>
            )}

            {/* Status Selector & Internal Notes */}
            <div className="space-y-3 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Recruitment Status:</span>
                <select
                  value={selectedApp.status}
                  onChange={(e) => handleStatusChange(selectedApp.id, e.target.value)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-bold bg-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  Internal Interview & Admin Notes:
                </label>
                <textarea
                  rows={3}
                  value={editingNotes}
                  onChange={(e) => setEditingNotes(e.target.value)}
                  placeholder="Notes from initial screening call, coding score, interview feedback..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  onClick={() => setSelectedApp(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  Close
                </button>
                <button
                  onClick={handleSaveNotes}
                  className="px-4 py-2 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold shadow-sm"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

