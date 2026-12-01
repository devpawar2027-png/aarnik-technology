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
  Plus,
  Trash2,
} from 'lucide-react';
import { AdminProduct } from '@/lib/management-service';

interface AdminProductFormClientProps {
  initialProduct?: AdminProduct | null;
  isEditMode?: boolean;
}

export default function AdminProductFormClient({
  initialProduct,
  isEditMode = false,
}: AdminProductFormClientProps) {
  const router = useRouter();

  // Collapsible Meta Details
  const [showMeta, setShowMeta] = useState<boolean>(true);

  // Form State
  const [name, setName] = useState(initialProduct?.name || '');
  const [slug, setSlug] = useState(initialProduct?.slug || '');
  const [tagline, setTagline] = useState(initialProduct?.tagline || '');
  const [category, setCategory] = useState(initialProduct?.category || 'Enterprise Software');
  const [shortDescription, setShortDescription] = useState(initialProduct?.shortDescription || '');
  const [fullDescription, setFullDescription] = useState(initialProduct?.fullDescription || '');
  const [image, setImage] = useState(initialProduct?.image || '');
  const [demoUrl, setDemoUrl] = useState(initialProduct?.demoUrl || '');
  const [sequence, setSequence] = useState<number>(initialProduct?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialProduct?.status || 'Active');

  // Features list
  const [features, setFeatures] = useState<string[]>(
    initialProduct?.features || ['Multi-branch support', 'Automated GST Invoicing', 'Role-based access control']
  );
  const [newFeatureText, setNewFeatureText] = useState('');

  // Meta Details State
  const [metaAuthor, setMetaAuthor] = useState(initialProduct?.metaAuthor || 'Aarnik Technology');
  const [metaTitle, setMetaTitle] = useState(initialProduct?.metaTitle || '');
  const [metaKeywords, setMetaKeywords] = useState(initialProduct?.metaKeywords || '');
  const [metaDescription, setMetaDescription] = useState(initialProduct?.metaDescription || '');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Auto-generate slug on name change if new
  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEditMode && (!slug || slug === name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))) {
      const generated = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      setSlug(generated);
    }
  };

  const handleAddFeature = () => {
    if (newFeatureText.trim()) {
      setFeatures([...features, newFeatureText.trim()]);
      setNewFeatureText('');
    }
  };

  const handleRemoveFeature = (idx: number) => {
    setFeatures(features.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Product Name is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      tagline: tagline.trim(),
      category: category.trim(),
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription.trim(),
      image: image.trim(),
      demoUrl: demoUrl.trim(),
      features,
      sequence: Number(sequence) || 0,
      status,
      isPublished: status === 'Active',
      metaAuthor: metaAuthor.trim(),
      metaTitle: metaTitle.trim(),
      metaKeywords: metaKeywords.trim(),
      metaDescription: metaDescription.trim(),
    };

    try {
      const endpoint = isEditMode
        ? `/api/admin/products/${initialProduct?.id}`
        : '/api/admin/products';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save product');
      }

      setSuccessMessage(isEditMode ? 'Product updated successfully!' : 'Product created successfully!');
      setTimeout(() => {
        router.push('/admin/products');
        router.refresh();
      }, 800);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Header matching reference */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight">
            {isEditMode ? 'Edit Product' : 'Add Product'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure product catalog entry, features, demo links, and search engine metadata.
          </p>
        </div>

        <Link
          href="/admin/products"
          className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold rounded shadow-xs transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>View Data</span>
        </Link>
      </div>

      {/* Notifications */}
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
        {/* SECTION 1: Collapsible Meta Details */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-2xs overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMeta(!showMeta)}
            className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-50/80 hover:bg-slate-100/70 border-b border-slate-200 transition-colors text-left"
          >
            <div className="flex items-center space-x-2">
              <span className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                Meta Details (SEO)
              </span>
              <span className="text-[10px] bg-blue-100 text-[#007bff] font-semibold px-2 py-0.5 rounded">
                Search Engine Optimization
              </span>
            </div>
            {showMeta ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {showMeta && (
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Meta Author */}
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Meta Author</label>
                  <input
                    type="text"
                    value={metaAuthor}
                    onChange={(e) => setMetaAuthor(e.target.value)}
                    placeholder="Aarnik Technology"
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                  />
                </div>

                {/* SEO URL / Slug */}
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    SEO URL (Slug) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, ''))}
                    placeholder="erp"
                    className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-mono focus:outline-none focus:border-[#007bff]"
                  />
                </div>
              </div>

              {/* Meta Title with character counter */}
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
                  placeholder="e.g. ERP Software in Ahmedabad | Aarnik Technology"
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>

              {/* Meta Keywords */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  placeholder="erp software, cloud erp ahmedabad, gst billing software"
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>

              {/* Meta Description with counter */}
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
                  placeholder="Concise search engine summary of the product..."
                  className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
                />
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: Basic Details */}
        <div className="bg-white rounded-lg border border-slate-200 shadow-2xs p-5 space-y-4 text-xs">
          <div className="font-bold text-xs text-slate-800 uppercase tracking-wider pb-2 border-b border-slate-100">
            Basic Details
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Product Name */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. ERP"
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#007bff]"
              />
            </div>

            {/* Category / Subtitle */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Enterprise Software"
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
              />
            </div>
          </div>

          {/* Tagline */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Enterprise Resource Planning for Modern Manufacturers & Wholesalers"
              className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
            />
          </div>

          {/* Short Description */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Short Description</label>
            <textarea
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Brief overview of capabilities..."
              className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Full Description</label>
            <textarea
              rows={4}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              placeholder="Comprehensive architectural and functional description..."
              className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
            />
          </div>

          {/* Image & Demo URL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Feature Image URL</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Live Demo URL</label>
              <input
                type="text"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://erp.aarniktechnology.com"
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs focus:outline-none focus:border-[#007bff]"
              />
            </div>
          </div>

          {/* Key Features List */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1">Key Product Features</label>
            <div className="space-y-1.5 mb-2">
              {features.map((feat, idx) => (
                <div key={idx} className="flex items-center justify-between p-2 bg-slate-50 rounded border border-slate-200">
                  <span className="text-slate-800">{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(idx)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={newFeatureText}
                onChange={(e) => setNewFeatureText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddFeature())}
                placeholder="Add a product feature..."
                className="flex-1 border border-slate-300 rounded px-3 py-1.5 text-xs focus:outline-none focus:border-[#007bff]"
              />
              <button
                type="button"
                onClick={handleAddFeature}
                className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded text-xs"
              >
                + Add
              </button>
            </div>
          </div>

          {/* Sequence & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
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
            href="/admin/products"
            className="px-4 py-2 rounded border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-100"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2 rounded bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <span>{isEditMode ? 'Update Data' : 'Add Data'}</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
