'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Search,
  RotateCcw,
  Eye,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2,
  AlertCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileText,
  HelpCircle,
  GraduationCap,
  Layers,
  ArrowUpRight,
  Briefcase,
  Users,
} from 'lucide-react';
import type { InternshipData } from '@/lib/types';

interface AdminInternshipsManagerProps {
  initialInternships: InternshipData[];
  stats: {
    totalInternships: number;
    activeInternships: number;
    publishedInternships: number;
    draftInternships: number;
    expiredInternships: number;
    totalApplications: number;
    pendingApplications: number;
    approvedApplications: number;
    rejectedApplications: number;
  };
}

export default function AdminInternshipsManager({
  initialInternships,
  stats,
}: AdminInternshipsManagerProps) {
  const [internships, setInternships] = useState<InternshipData[]>(initialInternships || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [visibilityFilter, setVisibilityFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Collapsible KPI stats bar state
  const [showStats, setShowStats] = useState<boolean>(true);

  // Inline Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Modal States
  const [viewingInternship, setViewingInternship] = useState<InternshipData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<InternshipData | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // FAQ Modal States
  const [faqModalInternship, setFaqModalInternship] = useState<InternshipData | null>(null);
  const [activeFaqs, setActiveFaqs] = useState<any[]>([]);
  const [editingFaqId, setEditingFaqId] = useState<number | null>(null);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', order: 1 });
  const [isSavingFaq, setIsSavingFaq] = useState(false);

  // Extract all unique category names for filter
  const categoryOptions = Array.from(
    new Set(
      internships
        .map((i) => i.category?.name)
        .filter(Boolean) as string[]
    )
  ).sort();

  // Filter & Sort Logic
  const filtered = internships.filter((item) => {
    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchesTitle = item.title.toLowerCase().includes(q);
      const matchesCategory = item.category?.name.toLowerCase().includes(q);
      const matchesSlug = item.slug.toLowerCase().includes(q);
      if (!matchesTitle && !matchesCategory && !matchesSlug) return false;
    }

    // Category filter
    if (selectedCategory !== 'all') {
      if (item.category?.name !== selectedCategory) return false;
    }

    // Status filter
    if (statusFilter !== 'all') {
      if (item.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    }

    // Visibility filter
    if (visibilityFilter !== 'all') {
      const isPub = visibilityFilter === 'published';
      if (item.isPublished !== isPub) return false;
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      comparison = (a.sequence || 0) - (b.sequence || 0);
    } else if (sortBy === 'name') {
      comparison = a.title.localeCompare(b.title);
    } else if (sortBy === 'category') {
      const catA = a.category?.name || '';
      const catB = b.category?.name || '';
      comparison = catA.localeCompare(catB);
    } else if (sortBy === 'status') {
      comparison = a.status.localeCompare(b.status);
    } else if (sortBy === 'created') {
      comparison = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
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
  const paginatedInternships = sorted.slice(startIndex, endIndex);

  // Reset filters
  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('sequence');
    setSortOrder('ASC');
    setSelectedCategory('all');
    setSearchTerm('');
    setStatusFilter('all');
    setVisibilityFilter('all');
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

  const handleSequenceSave = async (item: InternshipData) => {
    const newSeq = sequenceInputs[item.id] !== undefined ? sequenceInputs[item.id] : (item.sequence || 0);
    if (newSeq === item.sequence) return;

    setSavingSequenceId(item.id);
    try {
      const res = await fetch(`/api/admin/internships/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ sequence: newSeq }),
      });
      const data = await res.json();
      if (res.ok) {
        setInternships((prev) =>
          prev.map((i) => (i.id === item.id ? { ...i, sequence: newSeq } : i))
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

  // Toggle Active Status
  const handleToggleStatus = async (item: InternshipData) => {
    const newStatus = item.status === 'Active' ? 'Closed' : 'Active';

    // Optimistic update
    setInternships((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, status: newStatus } : i))
    );

    try {
      const res = await fetch(`/api/admin/internships/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) {
        // Rollback
        setInternships((prev) =>
          prev.map((i) => (i.id === item.id ? item : i))
        );
      }
    } catch (e) {
      // Rollback
      setInternships((prev) =>
        prev.map((i) => (i.id === item.id ? item : i))
      );
    }
  };

  // Toggle Published / Draft
  const handleTogglePublish = async (item: InternshipData) => {
    const nextState = !item.isPublished;

    setInternships((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, isPublished: nextState } : i))
    );

    try {
      const res = await fetch(`/api/admin/internships/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ isPublished: nextState }),
      });
      if (!res.ok) {
        setInternships((prev) =>
          prev.map((i) => (i.id === item.id ? item : i))
        );
      }
    } catch (e) {
      setInternships((prev) =>
        prev.map((i) => (i.id === item.id ? item : i))
      );
    }
  };

  // Delete Internship
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/internships/${deleteTarget.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (res.ok) {
        setInternships((prev) => prev.filter((i) => i.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        const data = await res.json();
        alert(data.error || 'Failed to delete internship.');
      }
    } catch (e) {
      alert('Error deleting internship.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Open FAQ Management Modal
  const openFaqModal = (item: InternshipData) => {
    setFaqModalInternship(item);
    setActiveFaqs(item.faqs || []);
    setEditingFaqId(null);
    setFaqForm({ question: '', answer: '', order: (item.faqs?.length || 0) + 1 });
  };

  // Save FAQ (Add or Edit)
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqModalInternship || !faqForm.question.trim() || !faqForm.answer.trim()) return;

    setIsSavingFaq(true);
    let updatedFaqs: any[];

    if (editingFaqId !== null) {
      updatedFaqs = activeFaqs.map((f) =>
        f.id === editingFaqId
          ? { ...f, question: faqForm.question.trim(), answer: faqForm.answer.trim(), order: Number(faqForm.order) || f.order }
          : f
      );
    } else {
      const newFaq = {
        id: Date.now(),
        question: faqForm.question.trim(),
        answer: faqForm.answer.trim(),
        order: Number(faqForm.order) || activeFaqs.length + 1,
        status: 'Active',
      };
      updatedFaqs = [...activeFaqs, newFaq];
    }

    try {
      const res = await fetch(`/api/admin/internships/${faqModalInternship.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ faqs: updatedFaqs }),
      });

      if (res.ok) {
        setActiveFaqs(updatedFaqs);
        setInternships((prev) =>
          prev.map((i) =>
            i.id === faqModalInternship.id
              ? { ...i, faqs: updatedFaqs, faqCount: updatedFaqs.length }
              : i
          )
        );
        setEditingFaqId(null);
        setFaqForm({ question: '', answer: '', order: updatedFaqs.length + 1 });
      } else {
        alert('Failed to save FAQ.');
      }
    } catch (err) {
      alert('Error updating FAQs.');
    } finally {
      setIsSavingFaq(false);
    }
  };

  // Delete FAQ
  const handleDeleteFaq = async (faqId: number) => {
    if (!faqModalInternship) return;
    const updatedFaqs = activeFaqs.filter((f) => f.id !== faqId);

    try {
      const res = await fetch(`/api/admin/internships/${faqModalInternship.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ faqs: updatedFaqs }),
      });

      if (res.ok) {
        setActiveFaqs(updatedFaqs);
        setInternships((prev) =>
          prev.map((i) =>
            i.id === faqModalInternship.id
              ? { ...i, faqs: updatedFaqs, faqCount: updatedFaqs.length }
              : i
          )
        );
      }
    } catch (err) {
      alert('Error deleting FAQ.');
    }
  };

  // Pagination buttons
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
      {/* Top Header matching Screenshot 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Internship
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage comprehensive technical internship offerings, sequence, categories, and FAQs.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <Link
            href="/admin/internship-categories"
            className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Manage Categories</span>
          </Link>

          <Link
            href="/admin/internships/create"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Data</span>
          </Link>
        </div>
      </div>

      {/* Compact KPI Statistics Ribbon */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-3 bg-slate-50/70 border-b border-slate-200 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 font-bold text-slate-700">
            <Briefcase className="w-4 h-4 text-[#0B3D91]" />
            <span>Internship & Pipeline Summary</span>
          </div>
          <button
            type="button"
            onClick={() => setShowStats(!showStats)}
            className="text-slate-500 hover:text-slate-800 flex items-center space-x-1 text-[11px] font-medium cursor-pointer"
          >
            <span>{showStats ? 'Collapse KPI Ribbon' : 'Expand KPI Ribbon'}</span>
            {showStats ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {showStats && (
          <div className="p-3.5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2.5 text-center">
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total</span>
              <span className="text-lg font-black text-slate-900">{stats.totalInternships}</span>
            </div>
            <div className="p-2 rounded-lg bg-emerald-50/60 border border-emerald-100">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Active</span>
              <span className="text-lg font-black text-emerald-700">{stats.activeInternships}</span>
            </div>
            <div className="p-2 rounded-lg bg-blue-50/60 border border-blue-100">
              <span className="text-[10px] font-bold text-[#0B3D91] uppercase tracking-wider block">Published</span>
              <span className="text-lg font-black text-[#0B3D91]">{stats.publishedInternships}</span>
            </div>
            <div className="p-2 rounded-lg bg-amber-50/60 border border-amber-100">
              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">Drafts</span>
              <span className="text-lg font-black text-amber-700">{stats.draftInternships}</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Expired</span>
              <span className="text-lg font-black text-slate-500">{stats.expiredInternships}</span>
            </div>
            <div className="p-2 rounded-lg bg-purple-50/60 border border-purple-100">
              <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider block">Applications</span>
              <span className="text-lg font-black text-purple-700">{stats.totalApplications}</span>
            </div>
            <div className="p-2 rounded-lg bg-amber-50/60 border border-amber-100">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider block">Pending</span>
              <span className="text-lg font-black text-amber-800">{stats.pendingApplications}</span>
            </div>
            <div className="p-2 rounded-lg bg-teal-50/60 border border-teal-100">
              <span className="text-[10px] font-bold text-teal-700 uppercase tracking-wider block">Selected</span>
              <span className="text-lg font-black text-teal-800">{stats.approvedApplications}</span>
            </div>
            <div className="p-2 rounded-lg bg-red-50/60 border border-red-100">
              <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider block">Rejected</span>
              <span className="text-lg font-black text-red-700">{stats.rejectedApplications}</span>
            </div>
          </div>
        )}
      </div>

      {/* Filter Toolbar matching Screenshot 2 */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2.5 items-center">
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
              <option value="category">Category</option>
              <option value="status">Status</option>
              <option value="created">Created Date</option>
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

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Category</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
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
              <option value="Upcoming">Upcoming</option>
              <option value="Expired">Expired</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          {/* Visibility Filter */}
          <div>
            <select
              value={visibilityFilter}
              onChange={(e) => {
                setVisibilityFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Visibility</option>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search name..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-8 pr-2.5 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Reset button */}
          <div>
            <button
              type="button"
              onClick={handleReset}
              className="w-full px-3 py-2 text-xs font-medium border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg inline-flex items-center justify-center space-x-1 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Table Container matching Screenshot 2 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-700 font-bold">
                <th className="py-3 px-3.5 w-10 text-center">#</th>
                <th className="py-3 px-4 min-w-[120px]">Category</th>
                <th className="py-3 px-4 min-w-[240px]">Name</th>
                <th className="py-3 px-4 min-w-[130px]">Sequence</th>
                <th className="py-3 px-3.5 w-24 text-center">FAQ</th>
                <th className="py-3 px-4 w-44 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedInternships.length > 0 ? (
                paginatedInternships.map((item, idx) => {
                  const currentInputValue =
                    sequenceInputs[item.id] !== undefined
                      ? sequenceInputs[item.id]
                      : (item.sequence || 0);

                  const faqCount = item.faqs ? item.faqs.length : (item.faqCount || 5);
                  const categoryName = item.category?.name || 'None';

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/60 transition-colors text-slate-700"
                    >
                      {/* Row Number */}
                      <td className="py-3 px-3.5 text-center font-medium text-slate-500">
                        {startIndex + idx + 1}
                      </td>

                      {/* Category */}
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {categoryName}
                      </td>

                      {/* Name (Blue Clickable Link matching Screenshot 2) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setViewingInternship(item)}
                            className="font-medium text-[#007bff] hover:text-[#0056b3] hover:underline text-left cursor-pointer"
                          >
                            {item.title}
                          </button>
                        </div>
                        <div className="flex items-center space-x-2 mt-0.5 text-[11px] text-slate-400">
                          <span>{item.duration || '3 Months'}</span>
                          <span>•</span>
                          <span>{item.mode || 'Hybrid'}</span>
                          <span>•</span>
                          <span className={item.isPublished ? 'text-emerald-600 font-medium' : 'text-slate-400'}>
                            {item.isPublished ? 'Published' : 'Draft'}
                          </span>
                        </div>
                      </td>

                      {/* Sequence Input (Inline editable matching Screenshot 2) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={currentInputValue}
                            onChange={(e) => handleSequenceChange(item.id, e.target.value)}
                            onBlur={() => handleSequenceSave(item)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                (e.target as HTMLInputElement).blur();
                              }
                            }}
                            className="w-20 px-2.5 py-1 text-xs border border-slate-300 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                          />
                          {savingSequenceId === item.id && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                          )}
                        </div>
                      </td>

                      {/* FAQ Button with count matching Screenshot 2 */}
                      <td className="py-3 px-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => openFaqModal(item)}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 rounded-md shadow-2xs transition-colors cursor-pointer"
                          title="Manage Internship FAQs"
                        >
                          <Edit2 className="w-3 h-3 text-slate-500" />
                          <span className="font-semibold text-slate-800">
                            ({faqCount})
                          </span>
                        </button>
                      </td>

                      {/* Action Buttons: View (Cyan), Edit (Blue), Delete (Red), Toggle (Green) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center space-x-1.5">
                          {/* View Button (Cyan square with Eye) */}
                          <button
                            type="button"
                            onClick={() => setViewingInternship(item)}
                            className="p-1.5 rounded-md bg-[#17a2b8] hover:bg-[#138496] text-white shadow-sm transition-colors cursor-pointer"
                            title="View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit Button (Blue square with Pencil) */}
                          <Link
                            href={`/admin/internships/${item.id}/edit`}
                            className="p-1.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center"
                            title="Edit Internship"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete Button (Red square with Trash) */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(item)}
                            className="p-1.5 rounded-md bg-[#dc3545] hover:bg-[#c82333] text-white shadow-sm transition-colors cursor-pointer"
                            title="Delete Internship"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Status Toggle Switch (Green when Active, Gray when Inactive) */}
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(item)}
                            className={`w-9 h-4.5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                              item.status === 'Active' ? 'bg-[#28a745]' : 'bg-slate-300'
                            }`}
                            title={`Status: ${item.status} (Click to toggle)`}
                          >
                            <div
                              className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${
                                item.status === 'Active' ? 'translate-x-4.5' : 'translate-x-0'
                              }`}
                            />
                          </button>

                          {/* Public Page Link */}
                          <Link
                            href={`/internship/${item.slug}`}
                            target="_blank"
                            className="p-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors inline-flex items-center justify-center"
                            title="Open Public Page"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No internships found matching your filters.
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

      {/* View Internship Details Modal */}
      {viewingInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 space-y-4 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wider block">
                  {viewingInternship.category?.name || 'Internship'}
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {viewingInternship.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setViewingInternship(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-3.5 rounded-lg border border-slate-100">
              <div>
                <span className="text-slate-400 block font-semibold">Duration:</span>
                <span className="font-medium text-slate-800">{viewingInternship.duration || '3 Months'}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Mode:</span>
                <span className="font-medium text-slate-800">{viewingInternship.mode || 'Hybrid'}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Stipend:</span>
                <span className="font-medium text-slate-800">{viewingInternship.stipend || 'Performance-based'}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Status:</span>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${
                  viewingInternship.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {viewingInternship.status}
                </span>
              </div>
            </div>

            {viewingInternship.shortDescription && (
              <div className="text-xs">
                <span className="text-slate-400 font-semibold block mb-1">Short Description:</span>
                <p className="text-slate-700 bg-white p-3 rounded-lg border border-slate-200">
                  {viewingInternship.shortDescription}
                </p>
              </div>
            )}

            <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100">
              <span className="text-slate-400 font-mono">SEO: /{viewingInternship.slug}</span>
              <div className="flex items-center space-x-2">
                <Link
                  href={`/admin/internships/${viewingInternship.id}/edit`}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#007bff] hover:bg-[#0069d9] rounded-lg transition-colors inline-flex items-center space-x-1"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Full Details</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setViewingInternship(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Delete Internship</h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to permanently delete{' '}
              <strong className="text-slate-800 font-semibold">
                "{deleteTarget.title}"
              </strong>
              ? All associated applicant records will be retained in accordance with retention policies.
            </p>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                {isDeleting ? (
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

      {/* FAQ Management Modal matching Reference Concept */}
      {faqModalInternship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full p-6 space-y-5 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 block">
                  FAQ Management
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  FAQs for {faqModalInternship.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFaqModalInternship(null)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Add / Edit FAQ Form */}
            <form onSubmit={handleSaveFaq} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  {editingFaqId !== null ? 'Edit FAQ Item' : 'Add New FAQ Item'}
                </span>
                {editingFaqId !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFaqId(null);
                      setFaqForm({ question: '', answer: '', order: activeFaqs.length + 1 });
                    }}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-3">
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Question *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. What is the stipend and eligibility for this internship?"
                    value={faqForm.question}
                    onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                    Order / Sequence
                  </label>
                  <input
                    type="number"
                    value={faqForm.order}
                    onChange={(e) => setFaqForm({ ...faqForm, order: Number(e.target.value) || 1 })}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Answer *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Detailed answer text..."
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingFaq}
                  className="px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors inline-flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSavingFaq && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingFaqId !== null ? 'Update FAQ' : 'Add FAQ'}</span>
                </button>
              </div>
            </form>

            {/* Existing FAQs Table */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold">
                    <th className="py-2.5 px-3 w-10 text-center">#</th>
                    <th className="py-2.5 px-3">Question & Answer</th>
                    <th className="py-2.5 px-3 w-20 text-center">Order</th>
                    <th className="py-2.5 px-3 w-24 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeFaqs.length > 0 ? (
                    activeFaqs.map((faq, i) => (
                      <tr key={faq.id || i} className="hover:bg-slate-50/60">
                        <td className="py-2.5 px-3 text-center text-slate-500 font-medium">
                          {i + 1}
                        </td>
                        <td className="py-2.5 px-3">
                          <p className="font-semibold text-slate-800">{faq.question}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">
                            {faq.answer}
                          </p>
                        </td>
                        <td className="py-2.5 px-3 text-center font-mono text-slate-600">
                          {faq.order || i + 1}
                        </td>
                        <td className="py-2.5 px-3 text-center">
                          <div className="flex items-center justify-center space-x-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingFaqId(faq.id);
                                setFaqForm({
                                  question: faq.question,
                                  answer: faq.answer,
                                  order: faq.order || i + 1,
                                });
                              }}
                              className="p-1.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white shadow-2xs transition-colors cursor-pointer"
                              title="Edit FAQ"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteFaq(faq.id)}
                              className="p-1.5 rounded-md bg-[#dc3545] hover:bg-[#c82333] text-white shadow-2xs transition-colors cursor-pointer"
                              title="Delete FAQ"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-400">
                        No FAQs added yet for this internship.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setFaqModalInternship(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
