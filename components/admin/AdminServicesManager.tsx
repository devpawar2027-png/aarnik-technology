'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Plus,
  Search,
  Eye,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2,
  AlertTriangle,
  RotateCcw,
  ExternalLink,
  HelpCircle,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { ServiceData, ServiceFAQItem } from '@/lib/types';

interface AdminServicesManagerProps {
  initialServices: ServiceData[];
  dbAvailable?: boolean;
}

export default function AdminServicesManager({
  initialServices,
  dbAvailable = true,
}: AdminServicesManagerProps) {
  const [services, setServices] = useState<ServiceData[]>(initialServices || []);
  const [actionError, setActionError] = useState<string | null>(null);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state: serviceId -> value
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Modals state
  const [viewingService, setViewingService] = useState<ServiceData | null>(null);
  const [faqService, setFaqService] = useState<ServiceData | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ServiceData | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // FAQ Modal state
  const [serviceFaqs, setServiceFaqs] = useState<ServiceFAQItem[]>([]);
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqOrder, setNewFaqOrder] = useState<number>(1);
  const [editingFaqId, setEditingFaqId] = useState<string | number | null>(null);
  const [editingFaqQuestion, setEditingFaqQuestion] = useState('');
  const [editingFaqAnswer, setEditingFaqAnswer] = useState('');
  const [editingFaqOrder, setEditingFaqOrder] = useState<number>(1);
  const [isSavingFaq, setIsSavingFaq] = useState(false);

  // Extract unique categories for the dropdown filter
  const uniqueCategories = Array.from(
    new Set(
      services
        .map((s) => s.category || s.subtitle || '')
        .filter((c) => Boolean(c.trim()))
    )
  );

  // Filter & Search
  const filtered = services.filter((svc) => {
    // Category filter
    if (selectedCategory !== 'All') {
      const cat = (svc.category || svc.subtitle || '').toLowerCase();
      if (!cat.includes(selectedCategory.toLowerCase())) {
        return false;
      }
    }

    // Search term
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchTitle = svc.title.toLowerCase().includes(term);
      const matchSlug = svc.slug.toLowerCase().includes(term);
      const matchCat = (svc.category || svc.subtitle || '').toLowerCase().includes(term);
      const matchDesc = (svc.shortDescription || '').toLowerCase().includes(term);
      if (!matchTitle && !matchSlug && !matchCat && !matchDesc) {
        return false;
      }
    }

    return true;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'sequence') {
      const seqA = a.order !== undefined ? a.order : (a.sequence !== undefined ? a.sequence : 0);
      const seqB = b.order !== undefined ? b.order : (b.sequence !== undefined ? b.sequence : 0);
      comparison = seqA - seqB;
    } else if (sortBy === 'name') {
      comparison = a.title.localeCompare(b.title);
    } else if (sortBy === 'category') {
      const catA = a.category || a.subtitle || '';
      const catB = b.category || b.subtitle || '';
      comparison = catA.localeCompare(catB);
    } else if (sortBy === 'status') {
      const statA = a.isPublished ? 1 : 0;
      const statB = b.isPublished ? 1 : 0;
      comparison = statA - statB;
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
  const paginatedServices = sorted.slice(startIndex, endIndex);

  // Reset filters
  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('sequence');
    setSortOrder('ASC');
    setSelectedCategory('All');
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

  const handleSequenceSave = async (svc: ServiceData) => {
    const currentSeq = svc.order !== undefined ? svc.order : (svc.sequence !== undefined ? svc.sequence : 0);
    const newSeq = sequenceInputs[svc.id] !== undefined ? sequenceInputs[svc.id] : currentSeq;
    if (newSeq === currentSeq) return;

    setSavingSequenceId(svc.id);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/services/${svc.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: newSeq, sequence: newSeq }),
      });
      if (res.ok) {
        setServices((prev) =>
          prev.map((s) => (s.id === svc.id ? { ...s, order: newSeq, sequence: newSeq } : s))
        );
      } else {
        const err = await res.json();
        const msg = err.error || 'Failed to update service sequence';
        setActionError(msg);
        alert(msg);
      }
    } catch (e) {
      const msg = 'Database or network error while updating service sequence.';
      setActionError(msg);
      alert(msg);
    } finally {
      setSavingSequenceId(null);
    }
  };

  // Toggle Publish Status
  const handleTogglePublish = async (svc: ServiceData) => {
    const nextPublished = !svc.isPublished;
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/services/${svc.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: nextPublished }),
      });
      if (res.ok) {
        setServices((prev) =>
          prev.map((s) => (s.id === svc.id ? { ...s, isPublished: nextPublished } : s))
        );
      } else {
        const err = await res.json();
        const msg = err.error || 'Failed to update status';
        setActionError(msg);
        alert(msg);
      }
    } catch (e) {
      const msg = 'Database or network error while updating service status.';
      setActionError(msg);
      alert(msg);
    }
  };

  // Delete Service
  const handleDeleteService = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/services/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        const err = await res.json();
        const msg = err.error || 'Failed to delete service.';
        setActionError(msg);
        setDeleteTarget(null);
        alert(msg);
      }
    } catch (e) {
      const msg = 'Database or network error while deleting service.';
      setActionError(msg);
      setDeleteTarget(null);
      alert(msg);
    } finally {
      setIsDeleting(false);
    }
  };

  // Open FAQ Management Modal
  const openFaqModal = (svc: ServiceData) => {
    setFaqService(svc);
    const existingFaqs = svc.faqs && svc.faqs.length > 0 ? svc.faqs : [];
    setServiceFaqs(existingFaqs);
    setNewFaqQuestion('');
    setNewFaqAnswer('');
    setNewFaqOrder(existingFaqs.length + 1);
    setEditingFaqId(null);
  };

  // Add FAQ to Service
  const handleAddFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqService || !newFaqQuestion.trim() || !newFaqAnswer.trim()) return;

    setIsSavingFaq(true);
    const newFaqItem: ServiceFAQItem = {
      id: Date.now(),
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
      order: Number(newFaqOrder) || (serviceFaqs.length + 1),
    };

    const updatedFaqs = [...serviceFaqs, newFaqItem].sort((a, b) => a.order - b.order);

    try {
      const res = await fetch(`/api/admin/services/${faqService.id}/faqs`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: updatedFaqs }),
      });
      if (res.ok) {
        setServiceFaqs(updatedFaqs);
        setServices((prev) =>
          prev.map((s) =>
            s.id === faqService.id
              ? { ...s, faqs: updatedFaqs, faqCount: updatedFaqs.length }
              : s
          )
        );
        setNewFaqQuestion('');
        setNewFaqAnswer('');
        setNewFaqOrder(updatedFaqs.length + 1);
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to add FAQ');
      }
    } catch (e) {
      alert('Error adding FAQ');
    } finally {
      setIsSavingFaq(false);
    }
  };

  // Start Editing FAQ
  const handleStartEditFaq = (faq: ServiceFAQItem) => {
    setEditingFaqId(faq.id);
    setEditingFaqQuestion(faq.question);
    setEditingFaqAnswer(faq.answer);
    setEditingFaqOrder(faq.order);
  };

  // Save Edited FAQ
  const handleSaveEditFaq = async (faqId: string | number) => {
    if (!faqService) return;
    setIsSavingFaq(true);

    const updatedFaqs = serviceFaqs
      .map((f) =>
        f.id === faqId
          ? {
              ...f,
              question: editingFaqQuestion.trim() || f.question,
              answer: editingFaqAnswer.trim() || f.answer,
              order: Number(editingFaqOrder) || f.order,
            }
          : f
      )
      .sort((a, b) => a.order - b.order);

    try {
      const res = await fetch(`/api/admin/services/${faqService.id}/faqs`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: updatedFaqs }),
      });
      if (res.ok) {
        setServiceFaqs(updatedFaqs);
        setServices((prev) =>
          prev.map((s) =>
            s.id === faqService.id
              ? { ...s, faqs: updatedFaqs, faqCount: updatedFaqs.length }
              : s
          )
        );
        setEditingFaqId(null);
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to update FAQ');
      }
    } catch (e) {
      alert('Error saving FAQ');
    } finally {
      setIsSavingFaq(false);
    }
  };

  // Delete FAQ
  const handleDeleteFaq = async (faqId: string | number) => {
    if (!faqService) return;
    const updatedFaqs = serviceFaqs.filter((f) => f.id !== faqId);

    setIsSavingFaq(true);
    try {
      const res = await fetch(`/api/admin/services/${faqService.id}/faqs`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: updatedFaqs }),
      });
      if (res.ok) {
        setServiceFaqs(updatedFaqs);
        setServices((prev) =>
          prev.map((s) =>
            s.id === faqService.id
              ? { ...s, faqs: updatedFaqs, faqCount: updatedFaqs.length }
              : s
          )
        );
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to delete FAQ');
      }
    } catch (e) {
      alert('Error deleting FAQ');
    } finally {
      setIsSavingFaq(false);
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
      {/* Top Header matching Screenshot 2 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Service
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage comprehensive enterprise services, sequence, categories, and service FAQs.
          </p>
        </div>

        <div className="flex items-center space-x-2.5">
          <Link
            href="/services"
            target="_blank"
            className="inline-flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </Link>

          <Link
            href="/admin/services/new"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add Data</span>
          </Link>
        </div>
      </div>

      {!dbAvailable && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm flex items-start space-x-2.5 shadow-sm">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
          <div>
            <span className="font-bold">Database connection unavailable (Read-Only Fallback Mode):</span>{' '}
            MySQL server is currently stopped or unreachable. Displaying the last-known-good service catalogue; adding, editing, or deleting services requires MySQL to be running.
          </div>
        </div>
      )}

      {actionError && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{actionError}</span>
          </div>
          <button
            type="button"
            onClick={() => setActionError(null)}
            className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
            aria-label="Dismiss error"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Filter Toolbar matching Screenshot 2 */}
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
              <option value="category">Category</option>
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

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
            >
              <option value="All">All Category</option>
              <option value="Web">Web</option>
              <option value="Mobile">Mobile</option>
              <option value="Marketing">Marketing</option>
              {uniqueCategories
                .filter((c) => !['web', 'mobile', 'marketing'].includes(c.toLowerCase()))
                .map((cat, i) => (
                  <option key={i} value={cat}>
                    {cat}
                  </option>
                ))}
            </select>
          </div>

          {/* Name / Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Name"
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

      {/* Main Services Table matching Screenshot 2 */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <th className="py-3 px-3 w-12 text-center">#</th>
                <th className="py-3 px-4 w-32">Category</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4 w-1/3">Sequence</th>
                <th className="py-3 px-4 text-center w-28">FAQ</th>
                <th className="py-3 px-4 text-center w-44">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              {paginatedServices.length > 0 ? (
                paginatedServices.map((svc, idx) => {
                  const rowNumber = startIndex + idx + 1;
                  const currentSeq =
                    svc.order !== undefined
                      ? svc.order
                      : svc.sequence !== undefined
                      ? svc.sequence
                      : 0;
                  const currentInputValue =
                    sequenceInputs[svc.id] !== undefined
                      ? sequenceInputs[svc.id]
                      : currentSeq;

                  const rawCategory = svc.category || svc.subtitle || 'Web';
                  const displayCategory =
                    rawCategory.toLowerCase().includes('mobile')
                      ? 'Mobile'
                      : rawCategory.toLowerCase().includes('market') || rawCategory.toLowerCase().includes('seo')
                      ? 'Marketing'
                      : 'Web';

                  const faqCount = svc.faqs ? svc.faqs.length : (svc.faqCount || 5);

                  return (
                    <tr
                      key={svc.id}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      {/* # Number */}
                      <td className="py-3 px-3 text-center font-medium text-slate-600">
                        {rowNumber}
                      </td>

                      {/* Category */}
                      <td className="py-3 px-4 font-medium text-slate-700">
                        {displayCategory}
                      </td>

                      {/* Name (Blue Clickable Link matching Screenshot 2) */}
                      <td className="py-3 px-4">
                        <button
                          type="button"
                          onClick={() => setViewingService(svc)}
                          className="font-medium text-[#007bff] hover:text-[#0056b3] hover:underline text-left cursor-pointer"
                        >
                          {svc.title}
                        </button>
                      </td>

                      {/* Sequence Input (Inline editable matching Screenshot 2) */}
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <input
                            type="number"
                            value={currentInputValue}
                            onChange={(e) => handleSequenceChange(svc.id, e.target.value)}
                            onBlur={() => handleSequenceSave(svc)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                (e.target as HTMLInputElement).blur();
                              }
                            }}
                            className="w-full max-w-sm px-3 py-1.5 text-xs border border-slate-300 rounded-md bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                          />
                          {savingSequenceId === svc.id && (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
                          )}
                        </div>
                      </td>

                      {/* FAQ Button with count matching Screenshot 2 */}
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => openFaqModal(svc)}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 text-xs border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 rounded-md shadow-2xs transition-colors cursor-pointer"
                          title="Manage Service FAQs"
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
                            onClick={() => setViewingService(svc)}
                            className="p-1.5 rounded-md bg-[#17a2b8] hover:bg-[#138496] text-white shadow-sm transition-colors cursor-pointer"
                            title="View Service Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit Button (Blue square with Pencil) */}
                          <Link
                            href={`/admin/services/${svc.id}/edit`}
                            className="p-1.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white shadow-sm transition-colors cursor-pointer inline-flex items-center justify-center"
                            title="Edit Service"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete Button (Red square with Trash) */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(svc)}
                            className="p-1.5 rounded-md bg-[#dc3545] hover:bg-[#c82333] text-white shadow-sm transition-colors cursor-pointer"
                            title="Delete Service"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Status Toggle Switch (Green when Published, Gray when Draft) */}
                          <button
                            type="button"
                            onClick={() => handleTogglePublish(svc)}
                            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
                              svc.isPublished ? 'bg-[#28a745]' : 'bg-slate-300'
                            }`}
                            title={`Status: ${
                              svc.isPublished ? 'Published' : 'Draft'
                            } (Click to toggle)`}
                          >
                            <div
                              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                                svc.isPublished ? 'translate-x-5' : 'translate-x-0'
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
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No services found matching current filters.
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

      {/* Quick View Details Modal */}
      {viewingService && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 border border-slate-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    viewingService.isPublished
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {viewingService.isPublished ? 'Published' : 'Draft'}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                  {viewingService.category || viewingService.subtitle || 'General'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setViewingService(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">{viewingService.title}</h2>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                /services/{viewingService.slug}
              </p>
            </div>

            {viewingService.featuredImage && (
              <div className="w-full h-44 rounded-xl overflow-hidden relative border border-slate-200">
                <img
                  src={viewingService.featuredImage}
                  alt={viewingService.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-3 text-xs text-slate-700">
              <div>
                <strong className="block text-slate-900 font-bold mb-1">
                  Short Description
                </strong>
                <p className="p-3 bg-slate-50 rounded-lg text-slate-600 border border-slate-100">
                  {viewingService.shortDescription}
                </p>
              </div>

              {viewingService.benefits && (
                <div>
                  <strong className="block text-slate-900 font-bold mb-1">
                    Key Benefits
                  </strong>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-600">
                    {Array.isArray(viewingService.benefits) ? (
                      <ul className="list-disc pl-4 space-y-1">
                        {viewingService.benefits.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{viewingService.benefits}</p>
                    )}
                  </div>
                </div>
              )}

              {viewingService.features && (
                <div>
                  <strong className="block text-slate-900 font-bold mb-1">
                    Core Capabilities & Features
                  </strong>
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-slate-600">
                    {Array.isArray(viewingService.features) ? (
                      <ul className="list-disc pl-4 space-y-1">
                        {viewingService.features.map((f, i) => (
                          <li key={i}>{f}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{viewingService.features}</p>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <Link
                href={`/services/${viewingService.slug}`}
                target="_blank"
                className="px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 inline-flex items-center space-x-1.5 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Public Page</span>
              </Link>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setViewingService(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Close
                </button>
                <Link
                  href={`/admin/services/${viewingService.id}/edit`}
                  className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#007bff] hover:bg-[#0069d9] shadow-sm inline-flex items-center space-x-1 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Full Service</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Service FAQ Management Modal */}
      {faqService && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 border border-slate-200 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Service FAQs: {faqService.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Manage questions and answers displayed on the public service page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFaqService(null)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Add New FAQ Form */}
            <form
              onSubmit={handleAddFaq}
              className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3"
            >
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wide flex items-center space-x-1">
                <Plus className="w-3.5 h-3.5 text-blue-600" />
                <span>Add New Question & Answer</span>
              </div>

              <div>
                <input
                  type="text"
                  required
                  placeholder="Frequently Asked Question..."
                  value={newFaqQuestion}
                  onChange={(e) => setNewFaqQuestion(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <textarea
                  rows={2}
                  required
                  placeholder="Detailed Answer..."
                  value={newFaqAnswer}
                  onChange={(e) => setNewFaqAnswer(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-500 font-medium">Order:</span>
                  <input
                    type="number"
                    value={newFaqOrder}
                    onChange={(e) => setNewFaqOrder(Number(e.target.value) || 1)}
                    className="w-16 px-2 py-1 text-xs border border-slate-300 rounded-md bg-white text-center"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSavingFaq}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-[#007bff] hover:bg-[#0069d9] shadow-sm inline-flex items-center space-x-1 disabled:opacity-60 cursor-pointer"
                >
                  {isSavingFaq && <Loader2 className="w-3 h-3 animate-spin" />}
                  <span>+ Add FAQ</span>
                </button>
              </div>
            </form>

            {/* Existing FAQs List */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>Existing FAQs ({serviceFaqs.length})</span>
              </div>

              {serviceFaqs.length > 0 ? (
                <div className="space-y-2">
                  {serviceFaqs.map((faq, index) => {
                    const isEditing = editingFaqId === faq.id;

                    return (
                      <div
                        key={faq.id || index}
                        className="p-3.5 bg-white rounded-xl border border-slate-200 text-xs space-y-2"
                      >
                        {isEditing ? (
                          <div className="space-y-2">
                            <input
                              type="text"
                              value={editingFaqQuestion}
                              onChange={(e) => setEditingFaqQuestion(e.target.value)}
                              className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md"
                            />
                            <textarea
                              rows={2}
                              value={editingFaqAnswer}
                              onChange={(e) => setEditingFaqAnswer(e.target.value)}
                              className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md"
                            />
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-1">
                                <span className="text-slate-400">Order:</span>
                                <input
                                  type="number"
                                  value={editingFaqOrder}
                                  onChange={(e) => setEditingFaqOrder(Number(e.target.value) || 1)}
                                  className="w-14 px-2 py-0.5 border border-slate-300 rounded text-center"
                                />
                              </div>
                              <div className="flex items-center space-x-1">
                                <button
                                  type="button"
                                  onClick={() => setEditingFaqId(null)}
                                  className="px-2 py-1 text-slate-500 hover:bg-slate-100 rounded"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSaveEditFaq(faq.id)}
                                  className="px-3 py-1 bg-[#007bff] text-white rounded font-bold"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-start justify-between gap-2">
                              <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                                <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-mono">
                                  #{faq.order}
                                </span>
                                <span>{faq.question}</span>
                              </div>
                              <div className="flex items-center space-x-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleStartEditFaq(faq)}
                                  className="p-1 text-slate-400 hover:text-blue-600 rounded hover:bg-blue-50"
                                  title="Edit FAQ"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteFaq(faq.id)}
                                  className="p-1 text-slate-400 hover:text-red-600 rounded hover:bg-red-50"
                                  title="Delete FAQ"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className="text-slate-600 leading-relaxed pl-6">
                              {faq.answer}
                            </p>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center text-slate-400 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  No FAQs added for this service yet. Use the form above to add one.
                </div>
              )}
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setFaqService(null)}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-800 hover:bg-slate-900"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Service Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Delete Service</h3>
                <p className="text-xs text-slate-500">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-xs text-slate-600">
              Are you sure you want to permanently delete service{' '}
              <strong className="text-slate-900">{deleteTarget.title}</strong>?
            </p>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteService}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-[#dc3545] hover:bg-[#c82333] shadow-sm inline-flex items-center space-x-1.5 disabled:opacity-60 cursor-pointer"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete Permanently</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
