'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  List,
} from 'lucide-react';
import { InternshipCategoryData } from '@/lib/types';

interface AdminInternshipCategoryFormClientProps {
  initialCategory?: InternshipCategoryData | null;
  mode: 'create' | 'edit';
}

const COMMON_ICONS = [
  'Code',
  'Terminal',
  'Layers',
  'Code2',
  'Smartphone',
  'Server',
  'Boxes',
  'Cpu',
  'FileCode',
  'FileCode2',
  'Palette',
  'Database',
  'Sparkles',
  'Globe',
  'Monitor',
];

export default function AdminInternshipCategoryFormClient({
  initialCategory,
  mode,
}: AdminInternshipCategoryFormClientProps) {
  const router = useRouter();

  // Meta details collapsed/expanded state
  const [metaOpen, setMetaOpen] = useState(true);

  // Form states
  const [form, setForm] = useState({
    name: initialCategory?.name || '',
    slug: initialCategory?.slug || '',
    description: initialCategory?.description || '',
    icon: initialCategory?.icon || 'Code',
    sequence: initialCategory?.sequence !== undefined ? initialCategory.sequence : 0,
    status: initialCategory?.status || (initialCategory?.isActive === false ? 'Inactive' : 'Active'),
    metaAuthor: initialCategory?.metaAuthor || 'Aarnik Technology',
    metaTitle:
      initialCategory?.metaTitle ||
      (initialCategory?.name ? `${initialCategory.name} in Ahmedabad - Aarnik Technology` : ''),
    metaKeywords: initialCategory?.metaKeywords || '',
    metaDescription:
      initialCategory?.metaDescription ||
      initialCategory?.description ||
      '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(mode === 'edit');

  // Auto-generate slug on category name change if not manually edited
  const handleNameChange = (val: string) => {
    setForm((prev) => {
      const updated = { ...prev, name: val };
      if (!slugManuallyEdited && mode === 'create') {
        updated.slug = val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '');
        if (!prev.metaTitle || prev.metaTitle.includes('in Ahmedabad - Aarnik Technology')) {
          updated.metaTitle = val ? `${val} in Ahmedabad - Aarnik Technology` : '';
        }
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Category Name is required.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    const payload = {
      name: form.name.trim(),
      slug: (form.slug || form.name)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, ''),
      description: form.description.trim(),
      icon: form.icon.trim() || 'Code',
      sequence: Number(form.sequence) || 0,
      status: form.status,
      isActive: form.status === 'Active',
      metaAuthor: form.metaAuthor.trim(),
      metaTitle: form.metaTitle.trim(),
      metaKeywords: form.metaKeywords.trim(),
      metaDescription: form.metaDescription.trim(),
    };

    try {
      let res;
      if (mode === 'edit' && initialCategory) {
        res = await fetch(`/api/admin/internship-categories/${initialCategory.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch('/api/admin/internship-categories', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify(payload),
        });
      }

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save internship category.');
      }

      setSuccess(
        mode === 'edit'
          ? 'Category updated successfully!'
          : 'New category created successfully!'
      );

      setTimeout(() => {
        router.push('/admin/internship-categories');
        router.refresh();
      }, 700);
    } catch (err: any) {
      setError(err.message || 'Error saving category.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5 max-w-7xl mx-auto">
      {/* Top Header matching reference */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            {mode === 'edit' ? 'Edit Internship Category' : 'Add Internship Category'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {mode === 'edit'
              ? `Editing category: ${initialCategory?.name || 'Category'}`
              : 'Create a new technology domain taxonomy for the public website and internship listings.'}
          </p>
        </div>

        <div>
          <Link
            href="/admin/internship-categories"
            className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <List className="w-4 h-4" />
            <span>View Data</span>
          </Link>
        </div>
      </div>

      {/* Notifications */}
      {error && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center space-x-2 text-xs font-medium animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center space-x-2 text-xs font-medium animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {/* Main Dedicated Form Container */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Collapsible Meta Details Container */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setMetaOpen(!metaOpen)}
            className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50 border-b border-slate-200 text-left hover:bg-slate-100/70 transition-colors cursor-pointer"
          >
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                Meta Details
              </span>
              <span className="text-[11px] text-slate-400">
                (Search Engine Optimization & Social Sharing)
              </span>
            </div>
            {metaOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {metaOpen && (
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Meta Author */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Meta Author
                  </label>
                  <input
                    type="text"
                    value={form.metaAuthor}
                    onChange={(e) => setForm({ ...form, metaAuthor: e.target.value })}
                    placeholder="e.g. Aarnik Technology"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* Meta Title */}
                <div className="lg:col-span-2">
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-700">Meta Title</label>
                    <span
                      className={`text-[10px] font-mono ${
                        form.metaTitle.length > 60 ? 'text-amber-600' : 'text-slate-400'
                      }`}
                    >
                      Characters: {form.metaTitle.length}/60
                    </span>
                  </div>
                  <input
                    type="text"
                    value={form.metaTitle}
                    onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                    placeholder="e.g. Python Internship in Ahmedabad - Aarnik Technology"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {/* SEO URL / Slug */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    SEO URL / Slug
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => {
                      setSlugManuallyEdited(true);
                      setForm({ ...form, slug: e.target.value });
                    }}
                    placeholder="e.g. python-internship, flutter-internship"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono text-blue-700"
                  />
                </div>
              </div>

              {/* Meta Keywords */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Meta Keywords
                </label>
                <input
                  type="text"
                  value={form.metaKeywords}
                  onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
                  placeholder="e.g. python internship, it internship ahmedabad, live project training"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Meta Description */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">Meta Description</label>
                  <span
                    className={`text-[10px] font-mono ${
                      form.metaDescription.length > 160 ? 'text-amber-600' : 'text-slate-400'
                    }`}
                  >
                    Characters: {form.metaDescription.length}/160
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  placeholder="Comprehensive SEO meta description summarizing the internship category..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Basic Category Details Container */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wide">
              Basic Category Details
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Name */}
            <div className="lg:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Category Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Python Internship, Flutter Mobile, MERN Stack"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
              />
            </div>

            {/* Icon Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Category Icon
              </label>
              <select
                value={form.icon}
                onChange={(e) => setForm({ ...form, icon: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
              >
                {COMMON_ICONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>

            {/* Sequence Number */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Sequence Number
              </label>
              <input
                type="number"
                value={form.sequence}
                onChange={(e) => setForm({ ...form, sequence: Number(e.target.value) || 0 })}
                placeholder="0"
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Description / Subtitle */}
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Description / Subtitle
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief summary of technology domain, frameworks, and candidate skills covered..."
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <p className="text-[11px] text-slate-400 mt-1">
                Active categories appear in candidate filter dropdowns and the public site.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons matching AkashSir Reference */}
        <div className="flex items-center space-x-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded-lg shadow-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{mode === 'edit' ? 'Update Data' : 'Save Data'}</span>
          </button>

          <Link
            href="/admin/internship-categories"
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
