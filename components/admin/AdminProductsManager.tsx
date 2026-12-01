'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  Pencil,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  HelpCircle,
} from 'lucide-react';
import type { AdminProduct, FAQItem } from '@/lib/management-types';

interface AdminProductsManagerProps {
  initialProducts: AdminProduct[];
}

export default function AdminProductsManager({ initialProducts }: AdminProductsManagerProps) {
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('sequence');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Sequence edits state
  const [sequenceInputs, setSequenceInputs] = useState<Record<number, number>>({});
  const [savingSequenceId, setSavingSequenceId] = useState<number | null>(null);

  // Status toggle state
  const [togglingStatusId, setTogglingStatusId] = useState<number | null>(null);

  // Delete modal state
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // View modal state
  const [viewProduct, setViewProduct] = useState<AdminProduct | null>(null);

  // FAQ Modal state
  const [faqModalProduct, setFaqModalProduct] = useState<AdminProduct | null>(null);
  const [activeFaqs, setActiveFaqs] = useState<FAQItem[]>([]);
  const [editingFaqId, setEditingFaqId] = useState<number | null>(null);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '', sequence: 1 });
  const [isSavingFaq, setIsSavingFaq] = useState(false);

  // Filter & Sort
  const filtered = products.filter((p) => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return p.name.toLowerCase().includes(q) || (p.tagline && p.tagline.toLowerCase().includes(q));
  });

  const sorted = [...filtered].sort((a, b) => {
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

  // Handlers
  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('sequence');
    setSortOrder('ASC');
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handleSequenceChange = (id: number, val: string) => {
    const num = val === '' ? 0 : parseInt(val, 10);
    setSequenceInputs((prev) => ({ ...prev, [id]: isNaN(num) ? 0 : num }));
  };

  const handleSequenceSave = async (prod: AdminProduct) => {
    const newSeq = sequenceInputs[prod.id] !== undefined ? sequenceInputs[prod.id] : prod.sequence;
    if (newSeq === prod.sequence) return;

    setSavingSequenceId(prod.id);
    try {
      const res = await fetch(`/api/admin/products/${prod.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sequence: newSeq }),
      });
      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === prod.id ? { ...p, sequence: newSeq } : p))
        );
      }
    } catch (err) {
      console.error('Failed to update sequence', err);
    } finally {
      setSavingSequenceId(null);
    }
  };

  const handleToggleStatus = async (prod: AdminProduct) => {
    const nextStatus = prod.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingStatusId(prod.id);

    try {
      const res = await fetch(`/api/admin/products/${prod.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus, isPublished: nextStatus === 'Active' }),
      });
      if (res.ok) {
        setProducts((prev) =>
          prev.map((p) => (p.id === prod.id ? { ...p, status: nextStatus, isPublished: nextStatus === 'Active' } : p))
        );
      }
    } catch (err) {
      console.error('Failed to toggle status', err);
    } finally {
      setTogglingStatusId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      const res = await fetch(`/api/admin/products/${deleteTarget.id}`, { method: 'DELETE' });
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
        setDeleteTarget(null);
      }
    } catch (err) {
      console.error('Failed to delete product', err);
    } finally {
      setIsDeleting(false);
    }
  };

  // FAQ Modal Handlers
  const openFaqModal = (prod: AdminProduct) => {
    setFaqModalProduct(prod);
    setActiveFaqs(prod.faqs || []);
    setEditingFaqId(null);
    setFaqForm({ question: '', answer: '', sequence: (prod.faqs?.length || 0) + 1 });
  };

  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqModalProduct || !faqForm.question.trim() || !faqForm.answer.trim()) return;
    setIsSavingFaq(true);

    let updatedFaqs: FAQItem[] = [];
    if (editingFaqId !== null) {
      updatedFaqs = activeFaqs.map((f) =>
        f.id === editingFaqId ? { ...f, question: faqForm.question, answer: faqForm.answer, sequence: faqForm.sequence } : f
      );
    } else {
      const newFaq: FAQItem = {
        id: Date.now(),
        question: faqForm.question.trim(),
        answer: faqForm.answer.trim(),
        sequence: faqForm.sequence || activeFaqs.length + 1,
        status: 'Active',
      };
      updatedFaqs = [...activeFaqs, newFaq];
    }

    try {
      const res = await fetch(`/api/admin/products/${faqModalProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: updatedFaqs }),
      });
      if (res.ok) {
        setActiveFaqs(updatedFaqs);
        setProducts((prev) =>
          prev.map((p) => (p.id === faqModalProduct.id ? { ...p, faqs: updatedFaqs } : p))
        );
        setEditingFaqId(null);
        setFaqForm({ question: '', answer: '', sequence: updatedFaqs.length + 1 });
      }
    } catch (err) {
      console.error('Failed to save FAQ', err);
    } finally {
      setIsSavingFaq(false);
    }
  };

  const handleDeleteFaq = async (faqId: number) => {
    if (!faqModalProduct) return;
    const updatedFaqs = activeFaqs.filter((f) => f.id !== faqId);

    try {
      const res = await fetch(`/api/admin/products/${faqModalProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ faqs: updatedFaqs }),
      });
      if (res.ok) {
        setActiveFaqs(updatedFaqs);
        setProducts((prev) =>
          prev.map((p) => (p.id === faqModalProduct.id ? { ...p, faqs: updatedFaqs } : p))
        );
      }
    } catch (err) {
      console.error('Failed to delete FAQ', err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Page Title & Add Data Button matching Screenshot 1 */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">Products</h1>
        <Link
          href="/admin/products/create"
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold rounded shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Data</span>
        </Link>
      </div>

      {/* Filter Row matching Screenshot 1 */}
      <div className="bg-white p-3 rounded-lg border border-slate-200/90 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Records per page */}
          <select
            value={recordsPerPage}
            onChange={(e) => {
              setRecordsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>

          {/* Sort By Field */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value="sequence">Sequence Number</option>
            <option value="name">Name</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
            className="border border-slate-300 rounded px-2.5 py-1.5 bg-white text-slate-700 focus:outline-none focus:border-[#007bff]"
          >
            <option value="ASC">ASC</option>
            <option value="DESC">DESC</option>
          </select>

          {/* Search by Name */}
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Name"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full border border-slate-300 rounded px-3 py-1.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-[#007bff]"
            />
          </div>

          {(searchTerm || sortBy !== 'sequence' || sortOrder !== 'ASC' || recordsPerPage !== 20) && (
            <button
              onClick={handleReset}
              className="px-2.5 py-1.5 text-slate-500 hover:text-slate-800 border border-slate-200 rounded flex items-center space-x-1 hover:bg-slate-50 transition-colors"
              title="Reset Filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Products Table matching Screenshot 1 */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold">
                <th className="py-2.5 px-3 w-12 text-center border-r border-slate-200">#</th>
                <th className="py-2.5 px-4 border-r border-slate-200">Name</th>
                <th className="py-2.5 px-4 w-32 border-r border-slate-200 text-center">FAQ</th>
                <th className="py-2.5 px-4 w-48 border-r border-slate-200 text-center">Sequence</th>
                <th className="py-2.5 px-4 w-44 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
              {paginated.length > 0 ? (
                paginated.map((prod, idx) => {
                  const rowSeq = sequenceInputs[prod.id] !== undefined ? sequenceInputs[prod.id] : prod.sequence;
                  const isSaving = savingSequenceId === prod.id;
                  const isToggling = togglingStatusId === prod.id;
                  const faqCount = prod.faqs?.length || 0;

                  return (
                    <tr key={prod.id} className="hover:bg-slate-50/60 transition-colors">
                      {/* # Index */}
                      <td className="py-2.5 px-3 text-center border-r border-slate-100 text-slate-500 font-semibold">
                        {startIndex + idx + 1}
                      </td>

                      {/* Name (Blue Clickable Link) */}
                      <td className="py-2.5 px-4 border-r border-slate-100">
                        <Link
                          href={`/admin/products/${prod.id}/edit`}
                          className="text-[#007bff] hover:text-[#0056b3] font-semibold hover:underline"
                        >
                          {prod.name}
                        </Link>
                        {prod.tagline && (
                          <div className="text-[11px] text-slate-400 font-normal">{prod.tagline}</div>
                        )}
                      </td>

                      {/* FAQ Button matching Screenshot 1 [Edit (2)] */}
                      <td className="py-2.5 px-4 border-r border-slate-100 text-center">
                        <button
                          type="button"
                          onClick={() => openFaqModal(prod)}
                          className="inline-flex items-center space-x-1 px-2 py-1 rounded border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-[11px] text-slate-700 font-semibold transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3 text-slate-600" />
                          <span>Edit ({faqCount})</span>
                        </button>
                      </td>

                      {/* Sequence Input */}
                      <td className="py-2.5 px-4 border-r border-slate-100 text-center">
                        <div className="flex items-center justify-center space-x-1">
                          <input
                            type="number"
                            min={0}
                            value={rowSeq}
                            onChange={(e) => handleSequenceChange(prod.id, e.target.value)}
                            onBlur={() => handleSequenceSave(prod)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSequenceSave(prod)}
                            className="w-20 border border-slate-300 rounded px-2 py-1 text-center text-xs font-semibold focus:outline-none focus:border-[#007bff]"
                          />
                          {isSaving && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#007bff]" />}
                        </div>
                      </td>

                      {/* Action Buttons: View (cyan), Edit (blue), Delete (red), Active switch (green/red) */}
                      <td className="py-2.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-1.5">
                          {/* View Cyan */}
                          <button
                            type="button"
                            onClick={() => setViewProduct(prod)}
                            className="p-1.5 rounded bg-[#17a2b8] hover:bg-[#138496] text-white transition-colors cursor-pointer shadow-2xs"
                            title="View Product"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Edit Blue */}
                          <Link
                            href={`/admin/products/${prod.id}/edit`}
                            className="p-1.5 rounded bg-[#007bff] hover:bg-[#0069d9] text-white transition-colors cursor-pointer shadow-2xs inline-block"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </Link>

                          {/* Delete Red */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(prod)}
                            className="p-1.5 rounded bg-[#dc3545] hover:bg-[#c82333] text-white transition-colors cursor-pointer shadow-2xs"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>

                          {/* Active / Inactive Switch Toggle matching Screenshot 1 */}
                          <button
                            type="button"
                            onClick={() => handleToggleStatus(prod)}
                            disabled={isToggling}
                            className={`w-9 h-5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                              prod.status === 'Active' ? 'bg-[#28a745]' : 'bg-[#dc3545]'
                            }`}
                            title={`Status: ${prod.status}. Click to toggle.`}
                          >
                            <div
                              className={`w-4 h-4 rounded-full bg-white transition-transform transform shadow-xs ${
                                prod.status === 'Active' ? 'translate-x-4' : 'translate-x-0'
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
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No products found. Click &quot;Add Data&quot; to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Working Pagination Bar */}
        {totalPages > 1 && (
          <div className="p-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 bg-slate-50/50">
            <div>
              Showing {startIndex + 1} to {endIndex} of {totalRecords} records
            </div>

            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={() => setCurrentPage(1)}
                disabled={safePage === 1}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                title="First Page"
              >
                <ChevronsLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Previous Page"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 2)
                .map((pageNum, idx, arr) => (
                  <React.Fragment key={pageNum}>
                    {idx > 0 && arr[idx - 1] !== pageNum - 1 && <span className="px-1 text-slate-400">...</span>}
                    <button
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-2.5 py-1 rounded text-xs font-semibold ${
                        safePage === pageNum
                          ? 'bg-[#007bff] text-white'
                          : 'border border-slate-200 bg-white hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {pageNum}
                    </button>
                  </React.Fragment>
                ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Next Page"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentPage(totalPages)}
                disabled={safePage === totalPages}
                className="px-2 py-1 rounded border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed"
                title="Last Page"
              >
                <ChevronsRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-sm w-full p-5 space-y-4">
            <div className="flex items-center space-x-2 text-[#dc3545]">
              <AlertCircle className="w-5 h-5" />
              <h3 className="font-bold text-sm text-slate-900">Delete Product</h3>
            </div>
            <p className="text-xs text-slate-600">
              Are you sure you want to delete <span className="font-bold text-slate-900">&quot;{deleteTarget.name}&quot;</span>? This action will remove the product and its associated FAQs.
            </p>
            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-3 py-1.5 rounded border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-3.5 py-1.5 rounded bg-[#dc3545] hover:bg-[#c82333] text-white text-xs font-bold flex items-center space-x-1"
              >
                {isDeleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>Delete</span>}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Product Details Modal */}
      {viewProduct && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3 border-slate-100">
              <h3 className="font-bold text-base text-slate-900">{viewProduct.name}</h3>
              <button
                onClick={() => setViewProduct(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Tagline</span>
                <p className="text-slate-800">{viewProduct.tagline || 'N/A'}</p>
              </div>
              <div>
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Short Description</span>
                <p className="text-slate-800">{viewProduct.shortDescription || 'N/A'}</p>
              </div>
              <div>
                <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Features</span>
                <ul className="list-disc pl-4 text-slate-700 space-y-0.5 mt-1">
                  {viewProduct.features?.map((f, i) => <li key={i}>{f}</li>) || <li>No features listed</li>}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Status</span>
                  <div className="font-semibold text-slate-800">{viewProduct.status}</div>
                </div>
                <div>
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Sequence</span>
                  <div className="font-semibold text-slate-800">{viewProduct.sequence}</div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setViewProduct(null)}
                className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product FAQ Management Modal */}
      {faqModalProduct && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3 border-slate-200">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Product FAQ Management</div>
                <h3 className="font-bold text-base text-slate-900 mt-0.5">
                  FAQs for: <span className="text-[#007bff]">{faqModalProduct.name}</span> ({activeFaqs.length})
                </h3>
              </div>
              <button
                onClick={() => setFaqModalProduct(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Existing FAQs List */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Saved FAQs</h4>
              {activeFaqs.length > 0 ? (
                <div className="space-y-2">
                  {activeFaqs.map((faq, idx) => (
                    <div key={faq.id} className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">
                          #{idx + 1}. {faq.question}
                        </span>
                        <div className="flex items-center space-x-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingFaqId(faq.id);
                              setFaqForm({ question: faq.question, answer: faq.answer, sequence: faq.sequence || idx + 1 });
                            }}
                            className="text-[#007bff] hover:text-[#0056b3] p-1 font-semibold"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteFaq(faq.id)}
                            className="text-[#dc3545] hover:text-[#c82333] p-1 font-semibold"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded">
                  No FAQs added yet for this product. Use the form below to add one.
                </div>
              )}
            </div>

            {/* Add / Edit FAQ Form */}
            <form onSubmit={handleSaveFaq} className="border-t pt-4 border-slate-200 space-y-3">
              <h4 className="text-xs font-bold text-slate-800">
                {editingFaqId !== null ? 'Edit FAQ Item' : 'Add New FAQ Question'}
              </h4>

              <div className="space-y-2 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Question *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Does Aarnik ERP support Indian GST e-invoicing?"
                    value={faqForm.question}
                    onChange={(e) => setFaqForm((prev) => ({ ...prev, question: e.target.value }))}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-[#007bff]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Answer *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Provide a detailed, helpful answer..."
                    value={faqForm.answer}
                    onChange={(e) => setFaqForm((prev) => ({ ...prev, answer: e.target.value }))}
                    className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-[#007bff]"
                  />
                </div>

                <div className="w-32">
                  <label className="block font-semibold text-slate-700 mb-1">Sequence</label>
                  <input
                    type="number"
                    min={0}
                    value={faqForm.sequence}
                    onChange={(e) => setFaqForm((prev) => ({ ...prev, sequence: Number(e.target.value) }))}
                    className="w-full border border-slate-300 rounded px-3 py-1 text-xs focus:outline-none focus:border-[#007bff]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2">
                {editingFaqId !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFaqId(null);
                      setFaqForm({ question: '', answer: '', sequence: activeFaqs.length + 1 });
                    }}
                    className="px-3 py-1.5 rounded border border-slate-200 text-xs text-slate-600 font-semibold"
                  >
                    Cancel Edit
                  </button>
                )}
                <button
                  type="submit"
                  disabled={isSavingFaq}
                  className="px-4 py-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white font-bold text-xs rounded transition-colors flex items-center space-x-1"
                >
                  {isSavingFaq ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>{editingFaqId !== null ? 'Update FAQ' : 'Save FAQ'}</span>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
