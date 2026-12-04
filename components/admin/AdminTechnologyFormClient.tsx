'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, AlertCircle, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { AdminTechnologyItem } from '@/lib/management-service-phase2';
import AdminImageField from './AdminImageField';

interface AdminTechnologyFormClientProps {
  initialTechnology?: AdminTechnologyItem | null;
  isEdit?: boolean;
}

export default function AdminTechnologyFormClient({
  initialTechnology,
  isEdit = false,
}: AdminTechnologyFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState<string>(initialTechnology?.name || '');
  const [category, setCategory] = useState<string>(initialTechnology?.category || 'Web & Mobile');
  const [icon, setIcon] = useState<string>(initialTechnology?.icon || 'Code');
  const [logoUrl, setLogoUrl] = useState<string>(initialTechnology?.logoUrl || '');
  const [description, setDescription] = useState<string>(initialTechnology?.description || '');
  const [isTop, setIsTop] = useState<boolean>(initialTechnology?.isTop || false);
  const [sequence, setSequence] = useState<number>(initialTechnology?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialTechnology?.status || 'Active');

  // Collapsible SEO fields
  const [isSeoOpen, setIsSeoOpen] = useState(false);
  const [metaAuthor, setMetaAuthor] = useState<string>(initialTechnology?.metaAuthor || 'Aarnik Technology');
  const [metaTitle, setMetaTitle] = useState<string>(initialTechnology?.metaTitle || '');
  const [metaKeywords, setMetaKeywords] = useState<string>(initialTechnology?.metaKeywords || '');
  const [metaDescription, setMetaDescription] = useState<string>(initialTechnology?.metaDescription || '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Technology name is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: name.trim(),
      category: category.trim(),
      icon: icon.trim(),
      logoUrl: logoUrl.trim(),
      description: description.trim(),
      isTop: Boolean(isTop),
      sequence: Number(sequence) || 0,
      status,
      metaAuthor: metaAuthor.trim(),
      metaTitle: metaTitle.trim(),
      metaKeywords: metaKeywords.trim(),
      metaDescription: metaDescription.trim(),
    };

    try {
      const url = isEdit && initialTechnology ? `/api/admin/pages/technologies/${initialTechnology.id}` : '/api/admin/pages/technologies';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save technology');
      }

      router.push('/admin/pages/technology');
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while saving.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link
            href="/admin/pages/technology"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Technologies</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit Technology' : 'Add New Technology'}
          </h1>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-6 p-3.5 bg-red-50 border border-red-200 rounded text-xs sm:text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Form Card */}
      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden">
        <div className="p-5 sm:p-6 space-y-5">
          {/* Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Technology Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Python, AI/ML, Full Stack, Flutter"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Category Domain
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Artificial Intelligence, Web Development"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
          </div>

          {/* Technology Logo / Icon */}
          <AdminImageField
            label="Technology Logo / Icon"
            value={logoUrl}
            onChange={setLogoUrl}
            folderPath="/uploads/technology"
            placeholder="https://... or /media/..."
            previewClassName="h-14 w-14 object-contain rounded border border-gray-200 bg-gray-50 p-1"
          />

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Description / Overview
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Framework tools, enterprise use-cases, and engineering competency..."
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
          </div>

          {/* Is Top Switch (Distinct and Independent) */}
          <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Feature in Top Tech Bar (Is Top?)</span>
              </div>
              <p className="text-[11px] text-amber-700 mt-0.5">
                Displays this technology in the prominent top badges and homepage highlight carousel.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsTop(!isTop)}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isTop ? 'bg-[#5cb85c]' : 'bg-gray-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  isTop ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Sequence and Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Sequence Number
              </label>
              <input
                type="number"
                value={sequence}
                onChange={(e) => setSequence(parseInt(e.target.value, 10) || 0)}
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          {/* Collapsible SEO details */}
          <div className="border border-gray-200 rounded overflow-hidden">
            <button
              type="button"
              onClick={() => setIsSeoOpen(!isSeoOpen)}
              className="w-full px-4 py-3 bg-gray-50 flex items-center justify-between text-xs font-bold text-gray-700 uppercase tracking-wider hover:bg-gray-100 transition-colors"
            >
              <span>Meta Details & Search Optimization</span>
              {isSeoOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {isSeoOpen && (
              <div className="p-4 space-y-4 bg-white border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Meta Author
                    </label>
                    <input
                      type="text"
                      value={metaAuthor}
                      onChange={(e) => setMetaAuthor(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      value={metaTitle}
                      onChange={(e) => setMetaTitle(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Meta Keywords
                  </label>
                  <input
                    type="text"
                    value={metaKeywords}
                    onChange={(e) => setMetaKeywords(e.target.value)}
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-2.5">
          <Link
            href="/admin/pages/technology"
            className="px-4 py-2 border border-gray-300 rounded text-xs sm:text-sm text-gray-700 bg-white hover:bg-gray-100 font-medium transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-medium rounded shadow-sm transition-colors disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEdit ? 'Update Technology' : 'Save Technology'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
