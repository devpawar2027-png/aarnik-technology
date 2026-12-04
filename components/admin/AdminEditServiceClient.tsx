'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Loader2,
  X,
  List,
  Save,
  ArrowLeft
} from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import MediaPickerModal from '@/components/admin/MediaPickerModal';
import { ServiceData, ServiceCategoryData } from '@/lib/types';

interface AdminEditServiceClientProps {
  initialService: ServiceData;
  initialCategories?: ServiceCategoryData[];
}

const DEFAULT_SERVICE_CATEGORIES = [
  'Web',
  'Mobile',
  'Marketing',
  'Web Development',
  'Mobile App Development',
  'Digital Marketing & SEO',
  'Custom Software Development',
  'UI/UX Design',
  'E-Commerce Solutions',
  'Cloud & DevOps Engineering',
  'Enterprise Maintenance & Support',
  'AI & Machine Learning Solutions',
  'API & Microservices Architecture',
];

export default function AdminEditServiceClient({
  initialService,
  initialCategories = [],
}: AdminEditServiceClientProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [mediaPickerField, setMediaPickerField] = useState<'banner' | 'feature' | 'image1' | 'image2' | null>(null);

  // Toggle for Meta Details (collapsed by default, click opens it)
  const [metaDetailsOpen, setMetaDetailsOpen] = useState(false);

  // Active Tab: 'basic' | 'section1' | 'section2' | 'section3' | 'section4' | 'section5'
  const [activeTab, setActiveTab] = useState<'basic' | 'section1' | 'section2' | 'section3' | 'section4' | 'section5'>('basic');

  // Pre-populate category options from database + fallback
  const dbCategoryNames = initialCategories.map((c) => c.name);
  const allCategoryOptions = Array.from(new Set([...dbCategoryNames, ...DEFAULT_SERVICE_CATEGORIES]));

  // Form State initialized directly from server-loaded initialService
  const [form, setForm] = useState({
    // Meta Details
    metaTitle: initialService.metaTitle || initialService.name || initialService.title || '',
    metaDescription: initialService.metaDescription || initialService.shortDescription || '',
    metaKeywords: initialService.metaKeywords || '',
    slug: initialService.slug || '',

    // Basic Details
    category: initialService.category || initialService.subtitle || 'Web',
    name: initialService.name || initialService.title || '',
    banner: initialService.banner || '',
    feature: initialService.feature || initialService.featuredImage || '',
    image1: initialService.image1 || '',
    image2: initialService.image2 || '',
    order: initialService.order !== undefined ? initialService.order : (initialService.sequence !== undefined ? initialService.sequence : 0),
    isPublished: initialService.isPublished !== undefined ? Boolean(initialService.isPublished) : true,

    // Section Tabs
    section1: initialService.section1 || initialService.fullDescriptionText || '',
    section2: initialService.section2 || '',
    section3: initialService.section3 || '',
    section4: initialService.section4 || '',
    section5: initialService.section5 || '',
  });

  // Calculate word count
  const countWords = (text: string) => {
    if (!text || !text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  // Handle native file selection with automatic client-side optimization (strict image-only <= 5 MB)
  const handleFileChange = (field: 'banner' | 'feature' | 'image1' | 'image2', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(ext) || (file.type && !file.type.startsWith('image/'))) {
      setError('Only image files (png, jpg, jpeg, webp, gif, svg, ico, avif) are allowed.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be 5 MB or less.');
      e.target.value = '';
      return;
    }

    setError(null);
    const img = new Image();
    const reader = new FileReader();
    reader.onload = (event) => {
      img.src = event.target?.result as string;
    };
    img.onload = () => {
      let maxDim = 1600;
      if (field === 'feature') maxDim = 1200;
      if (field === 'image1') maxDim = 800;
      if (field === 'image2') maxDim = 1200;

      let width = img.width;
      let height = img.height;

      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        const optimized = canvas.toDataURL('image/jpeg', 0.88);
        setForm((prev) => ({
          ...prev,
          [field]: optimized,
        }));
      } else {
        setForm((prev) => ({
          ...prev,
          [field]: img.src,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!form.name.trim()) {
      setError('Please enter the Service Name.');
      setLoading(false);
      return;
    }

    const slugToUse = form.slug.trim() || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const payload = {
      ...form,
      slug: slugToUse,
      name: form.name.trim(),
      title: form.name.trim(),
      category: form.category || 'Web',
      subtitle: form.category || 'Web',
      shortDescription: form.metaDescription || `${form.name} enterprise engineering services by Aarnik Technology.`,
      isPublished: form.isPublished,
      order: Number(form.order) || 0,
      sequence: Number(form.order) || 0,
      faqs: initialService.faqs || [],
    };

    try {
      const res = await fetch(`/api/admin/services/${initialService.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update service.');
      }

      setSuccess('Service updated successfully! Redirecting...');
      setTimeout(() => {
        router.push('/admin/services');
        router.refresh();
      }, 800);
    } catch (err: any) {
      setError(err.message || 'Error occurred while saving service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-20">
      {/* Top Header matching reference */}
      <div className="bg-white px-6 py-3 rounded-md border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Edit Service
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Modify service metadata, categories, media, and multi-section content.
          </p>
        </div>

        <Link
          href="/admin/services"
          className="inline-flex items-center px-3.5 py-1.5 rounded bg-[#009fa6] hover:bg-[#008b91] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
        >
          <List className="w-4 h-4 mr-1.5" />
          <span>View Data</span>
        </Link>
      </div>

      {error && (
        <div className="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-center animate-in fade-in">
          <AlertCircle className="w-5 h-5 mr-2 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center animate-in fade-in">
          <CheckCircle2 className="w-5 h-5 mr-2 shrink-0 text-emerald-600" />
          <span>{success}</span>
        </div>
      )}

      {/* Main Single Card Form matching screenshots */}
      <form onSubmit={handleSubmit} className="bg-white rounded-md border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
        {/* Meta Details Toggle Button */}
        <div>
          <button
            type="button"
            onClick={() => setMetaDetailsOpen(!metaDetailsOpen)}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded bg-[#009fa6] hover:bg-[#008b91] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
          >
            {metaDetailsOpen ? (
              <Eye className="w-3.5 h-3.5" />
            ) : (
              <EyeOff className="w-3.5 h-3.5" />
            )}
            <span>Meta Details</span>
          </button>
        </div>

        {/* Collapsible Meta Form */}
        {metaDetailsOpen && (
          <div className="space-y-4 pt-1 pb-3">
            {/* Meta Title */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Meta Title <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-red-600 font-semibold">
                  Word Count : {countWords(form.metaTitle)}/60
                </span>
              </div>
              <input
                type="text"
                placeholder="Meta Title"
                value={form.metaTitle}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>

            {/* Meta Description */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Meta Description <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-red-600 font-semibold">
                  Word Count : {countWords(form.metaDescription)}/160
                </span>
              </div>
              <textarea
                rows={2}
                placeholder="Meta Description"
                value={form.metaDescription}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>

            {/* Meta Keywords */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Meta Keywords <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="website development, custom software, mobile app, cloud solutions"
                value={form.metaKeywords}
                onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>

            {/* SEO URL */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                SEO URL <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="SEO URL"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm font-mono text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
          </div>
        )}

        {/* Full-width blue horizontal accent line directly above tabs */}
        <div className="w-full h-[2.5px] bg-[#007bff]" />

        {/* Tabs Bar matching screenshot */}
        <div className="flex border-b border-slate-200 overflow-x-auto text-xs">
          {[
            { id: 'basic', label: 'Basic Details' },
            { id: 'section1', label: 'Section 1' },
            { id: 'section2', label: 'Section 2' },
            { id: 'section3', label: 'Section 3' },
            { id: 'section4', label: 'Section 4' },
            { id: 'section5', label: 'Section 5' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-xs transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-l border-r border-b border-slate-300 bg-white font-bold text-slate-800'
                    : 'text-[#007bff] hover:text-blue-700 font-normal bg-transparent border-0'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="pt-3">
          {/* TAB 1: Basic Details */}
          {activeTab === 'basic' && (
            <div className="space-y-4">
              {/* Row 1: Category, Name, Banner, Feature */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff] bg-white text-slate-700 font-medium"
                  >
                    <option value="">Select Category</option>
                    {allCategoryOptions.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff] font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Banner</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('banner', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('banner')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 1600 * 300
                  </div>
                  {form.banner && (
                    <div className="mt-1 relative inline-block">
                      <img src={form.banner} alt="Banner Preview" className="h-10 w-28 rounded border border-slate-300 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, banner: '' }))}
                        className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold cursor-pointer"
                        title="Remove image"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Feature</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('feature', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('feature')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 1200 * 630
                  </div>
                  {form.feature && (
                    <div className="mt-1 relative inline-block">
                      <img src={form.feature} alt="Feature Preview" className="h-10 w-20 rounded border border-slate-300 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, feature: '' }))}
                        className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold cursor-pointer"
                        title="Remove image"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Row 2: Image 1, Image 2, Status, Display Order */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Image 1</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('image1', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('image1')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 780 * 140
                  </div>
                  {form.image1 && (
                    <div className="mt-1 relative inline-block">
                      <img src={form.image1} alt="Image 1 Preview" className="h-10 w-24 rounded border border-slate-300 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, image1: '' }))}
                        className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold cursor-pointer"
                        title="Remove image"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Image 2</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('image2', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('image2')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 1170 * 155
                  </div>
                  {form.image2 && (
                    <div className="mt-1 relative inline-block">
                      <img src={form.image2} alt="Image 2 Preview" className="h-10 w-28 rounded border border-slate-300 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, image2: '' }))}
                        className="absolute -top-1 -right-1 bg-red-500 hover:bg-red-600 text-white rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold cursor-pointer"
                        title="Remove image"
                      >
                        &times;
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                  <select
                    value={form.isPublished ? 'published' : 'draft'}
                    onChange={(e) => setForm({ ...form, isPublished: e.target.value === 'published' })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff] bg-white text-slate-700 font-medium"
                  >
                    <option value="published">Published (Public)</option>
                    <option value="draft">Draft (Hidden)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Display Order</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff] font-medium"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Section 1 */}
          {activeTab === 'section1' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Section 1</label>
              <RichTextEditor
                label="Section 1"
                value={form.section1}
                onChange={(val) => setForm({ ...form, section1: val })}
                placeholder="Enter Section 1 description and details..."
              />
            </div>
          )}

          {/* TAB 3: Section 2 */}
          {activeTab === 'section2' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Section 2</label>
              <RichTextEditor
                label="Section 2"
                value={form.section2}
                onChange={(val) => setForm({ ...form, section2: val })}
                placeholder="Enter Section 2 description and details..."
              />
            </div>
          )}

          {/* TAB 4: Section 3 */}
          {activeTab === 'section3' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Section 3</label>
              <RichTextEditor
                label="Section 3"
                value={form.section3}
                onChange={(val) => setForm({ ...form, section3: val })}
                placeholder="Enter Section 3 description and details..."
              />
            </div>
          )}

          {/* TAB 5: Section 4 */}
          {activeTab === 'section4' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Section 4</label>
              <RichTextEditor
                label="Section 4"
                value={form.section4}
                onChange={(val) => setForm({ ...form, section4: val })}
                placeholder="Enter Section 4 description and details..."
              />
            </div>
          )}

          {/* TAB 6: Section 5 */}
          {activeTab === 'section5' && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-700">Section 5</label>
              <RichTextEditor
                label="Section 5"
                value={form.section5}
                onChange={(val) => setForm({ ...form, section5: val })}
                placeholder="Enter Section 5 description and details..."
              />
            </div>
          )}
        </div>

        {/* Bottom Form Actions matching screenshot */}
        <div className="flex items-center space-x-2 pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-1.5 rounded bg-[#007bff] hover:bg-blue-600 text-white text-xs font-bold shadow-sm transition-all inline-flex items-center space-x-1.5 disabled:opacity-60 cursor-pointer"
          >
            {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{loading ? 'Updating...' : 'Update Data'}</span>
          </button>
          <Link
            href="/admin/services"
            className="px-4 py-1.5 rounded bg-[#009fa6] hover:bg-[#008b91] text-white text-xs font-bold shadow-sm transition-all cursor-pointer inline-flex items-center space-x-1"
          >
            <List className="w-3.5 h-3.5" />
            <span>View Data</span>
          </Link>
          <Link
            href="/admin/services"
            className="px-4 py-1.5 rounded border border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-medium transition-colors cursor-pointer"
          >
            Cancel
          </Link>
        </div>
      </form>

      {/* Footer matching screenshot */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-4 px-2">
        <span>Copyright 2026 Aarnik Technology. All rights reserved.</span>
        <span>IP 49.36.67.77</span>
      </div>

      <MediaPickerModal
        isOpen={Boolean(mediaPickerField)}
        initialPath="/uploads/services"
        onClose={() => setMediaPickerField(null)}
        onSelect={(url) => {
          if (mediaPickerField) {
            setForm((prev) => ({ ...prev, [mediaPickerField]: url }));
          }
        }}
      />
    </div>
  );
}
