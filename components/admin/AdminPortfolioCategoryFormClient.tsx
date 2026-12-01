'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronUp,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react';
import { AdminPortfolioCategory } from '@/lib/management-service';

interface AdminPortfolioCategoryFormClientProps {
  initialCategory?: AdminPortfolioCategory | null;
  isEditMode?: boolean;
}

export default function AdminPortfolioCategoryFormClient({
  initialCategory,
  isEditMode = false,
}: AdminPortfolioCategoryFormClientProps) {
  const router = useRouter();

  const [showMeta, setShowMeta] = useState<boolean>(true);

  // Form State
  const [name, setName] = useState(initialCategory?.name || '');
  const [slug, setSlug] = useState(initialCategory?.slug || '');
  const [description, setDescription] = useState(initialCategory?.description || '');
  const [sequence, setSequence] = useState<number>(initialCategory?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialCategory?.status || 'Active');

  // Meta State
  const [metaAuthor, setMetaAuthor] = useState(initialCategory?.metaAuthor || 'Aarnik Technology');
  const [metaTitle, setMetaTitle] = useState(initialCategory?.metaTitle || '');
  const [metaKeywords, setMetaKeywords] = useState(initialCategory?.metaKeywords || '');
  const [metaDescription, setMetaDescription] = useState(initialCategory?.metaDescription || '');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEditMode && (!slug || slug === name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Category Name is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      description: description.trim(),
      sequence: Number(sequence) || 0,
      status,
      metaAuthor: metaAuthor.trim(),
      metaTitle: metaTitle.trim(),
      metaKeywords: metaKeywords.trim(),
      metaDescription: metaDescription.trim(),
    };

    try {
      const endpoint = isEditMode
        ? `/api/admin/portfolio-categories/${initialCategory?.id}`
        : '/api/admin/portfolio-categories';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save portfolio category');
      }

      setSuccessMessage(isEditMode ? 'Category updated successfully!' : 'Category created successfully!');
      setTimeout(() => {
        router.push('/admin/portfolio-categories');
        router.refresh();
      }, 800);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
            {isEditMode ? 'Edit Portfolio Category' : 'Add Portfolio Category'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Organize case study sectors, industry domains, and metadata.
          </p>
        </div>

        <Link
          href="/admin/portfolio-categories"
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold rounded shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>View Data</span>
        </Link>
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Meta Details */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMeta(!showMeta)}
            className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50/80 hover:bg-slate-100/70 border-b border-slate-200 transition-colors text-left"
          >
            <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">
              Meta Details
            </span>
            {showMeta ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </button>

          {showMeta && (
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Meta Author</label>
                  <input
                    type="text"
                    value={metaAuthor}
                    onChange={(e) => setMetaAuthor(e.target.value)}
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    SEO URL (Slug) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, ''))}
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#007bff]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Meta Title</label>
                  <span className={`text-[11px] font-mono ${metaTitle.length > 60 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {metaTitle.length}/60 chars
                  </span>
                </div>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Meta Description</label>
                  <span className={`text-[11px] font-mono ${metaDescription.length > 160 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {metaDescription.length}/160 chars
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Basic Details */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-2xs p-5 space-y-4 text-xs">
          <div className="font-bold text-xs text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100">
            Basic Details
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Category Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. WEB & DIGITAL"
              className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#007bff]"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Overview of this portfolio category..."
              className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Sequence Number</label>
              <input
                type="number"
                min={0}
                value={sequence}
                onChange={(e) => setSequence(Number(e.target.value))}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#007bff]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-semibold bg-white text-slate-800 focus:outline-none focus:border-[#007bff]"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <Link
            href="/admin/portfolio-categories"
            className="px-4 py-2 rounded border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 rounded bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
          >
            {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <span>{isEditMode ? 'Update Data' : 'Add Data'}</span>}
          </button>
        </div>
      </form>
    </div>
  );
}
