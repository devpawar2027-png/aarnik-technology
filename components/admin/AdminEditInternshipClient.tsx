'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  X,
  List,
  Save,
} from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import MediaPickerModal from '@/components/admin/MediaPickerModal';
import { InternshipData, InternshipCategoryData } from '@/lib/types';

interface AdminEditInternshipClientProps {
  initialInternship: InternshipData;
  initialCategories: InternshipCategoryData[];
}

export default function AdminEditInternshipClient({
  initialInternship,
  initialCategories,
}: AdminEditInternshipClientProps) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [mediaPickerField, setMediaPickerField] = useState<'banner' | 'thumbnail' | null>(null);

  // Toggle for Meta Details (collapsed by default, click opens it)
  const [metaDetailsOpen, setMetaDetailsOpen] = useState(false);

  // Active Tab: 'basic' | 'overview' | 'section1' | 'section2' | 'section3'
  const [activeTab, setActiveTab] = useState<'basic' | 'overview' | 'section1' | 'section2' | 'section3'>('basic');

  // Form State initialized directly from server-loaded initialInternship
  const [form, setForm] = useState({
    // Meta Details
    metaAuthor: initialInternship.metaAuthor || 'Aarnik Technology',
    metaTitle: initialInternship.metaTitle || initialInternship.title || '',
    metaDescription: initialInternship.metaDescription || initialInternship.shortDescription || '',
    metaKeywords: initialInternship.metaKeywords || '',
    slug: initialInternship.slug || '',

    // Basic Details
    title: initialInternship.title || '',
    categoryId: String(initialInternship.categoryId || (initialCategories[0]?.id || 1)),
    banner: initialInternship.banner || initialInternship.image || '',
    thumbnail: initialInternship.thumbnail || initialInternship.image || '',
    image: initialInternship.image || '',
    brochure: initialInternship.brochure || '',
    youtubeImage: initialInternship.youtubeImage || '',
    youtubeLink: initialInternship.youtubeLink || '',
    sortDetail: initialInternship.shortDescription || '',
    sequence: initialInternship.sequence !== undefined ? initialInternship.sequence : 0,
    duration: initialInternship.duration || '3 Months',
    mode: initialInternship.mode || 'Hybrid',
    location: initialInternship.location || 'Ahmedabad, Gujarat',
    stipend: initialInternship.stipend || 'Performance-based Stipend',
    availablePositions: initialInternship.availablePositions || 5,
    status: initialInternship.status || 'Active',
    isPublished: initialInternship.isPublished !== undefined ? Boolean(initialInternship.isPublished) : true,

    // Overview Tab
    overview: initialInternship.overview || initialInternship.description || '',

    // Section 1: Includes
    section1Title: initialInternship.section1Title || 'Course Curriculum & Syllabus',
    section1Content: initialInternship.section1Content || '',

    // Section 2: Prerequisites
    section2Title: initialInternship.section2Title || 'Live Industry Projects',
    section2Content: initialInternship.section2Content || '',

    // Section 3: Offers (Sidebar)
    section3Title: initialInternship.section3Title || 'Certification & Career Support',
    section3Content: initialInternship.section3Content || '',
  });

  // Calculate word count
  const countWords = (text: string) => {
    if (!text || !text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  // Handle native file selection with automatic client-side optimization (strict image-only <= 5 MB for images)
  const handleFileChange = (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (field === 'brochure') {
      if (file.size > 5 * 1024 * 1024) {
        setError('Brochure file size must be 5 MB or less.');
        e.target.value = '';
        return;
      }
      setError(null);
      const reader = new FileReader();
      reader.onload = (event) => {
        setForm((prev) => ({
          ...prev,
          [field]: event.target?.result as string,
        }));
      };
      reader.readAsDataURL(file);
      return;
    }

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
    // For images, optimize size using canvas
    const img = new Image();
    const reader = new FileReader();
    reader.onload = (event) => {
      img.src = event.target?.result as string;
    };
    img.onload = () => {
      const maxDim = field === 'banner' ? 1920 : 800;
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

  // Helper to extract YouTube ID and set thumbnail
  const handleGetYoutubeImage = () => {
    if (!form.youtubeLink) {
      alert('Please enter a YouTube Link first (e.g., https://youtu.be/jf4-3x7ybNc).');
      return;
    }

    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = form.youtubeLink.match(regExp);

    if (match && match[2].length === 11) {
      const videoId = match[2];
      const thumbUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      setForm((prev) => ({ ...prev, youtubeImage: thumbUrl }));
    } else {
      alert('Could not parse YouTube video ID. Please check the URL.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    if (!form.title.trim()) {
      setError('Please enter the Internship Name.');
      setLoading(false);
      return;
    }

    const slugToUse = (form.slug.trim() || form.title)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/-+/g, '-')
      .replace(/(^-|-$)+/g, '');
    const chosenMedia = form.thumbnail || form.image || form.banner || '';

    const payload = {
      ...form,
      slug: slugToUse,
      shortDescription: form.sortDetail || `${form.title} live project training at Aarnik Technology.`,
      categoryId: Number(form.categoryId),
      image: chosenMedia,
      thumbnail: form.thumbnail || form.image || chosenMedia,
      banner: form.banner || chosenMedia,
      sequence: Number(form.sequence) || 0,
      faqs: initialInternship.faqs || [],
    };

    try {
      const res = await fetch(`/api/admin/internships/${initialInternship.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update internship.');
      }

      setSuccess('Internship updated successfully! Redirecting...');
      setTimeout(() => {
        router.push('/admin/internships');
        router.refresh();
      }, 800);
    } catch (err: any) {
      setError(err.message || 'Error occurred while saving.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4 pb-20">
      {/* Top Header matching reference */}
      <div className="bg-white px-6 py-3 rounded-md border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/internships"
            className="p-1.5 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
            Edit Internship: <span className="text-[#0B3D91]">{form.title}</span>
          </h1>
        </div>
        <Link
          href="/admin/internships"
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
          <div className="space-y-4 pt-1 pb-3 border-b border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Meta Author */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Meta Author
                </label>
                <input
                  type="text"
                  placeholder="Meta Author"
                  value={form.metaAuthor}
                  onChange={(e) => setForm({ ...form, metaAuthor: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                />
              </div>

              {/* SEO URL / Slug */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  SEO URL <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. python-internship-in-ahmedabad"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff] font-mono text-blue-700"
                />
              </div>
            </div>

            {/* Meta Title */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-700">
                  Meta Title <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-red-600 font-semibold">
                  Characters: {form.metaTitle.length}/60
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
                  Characters: {form.metaDescription.length}/160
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
                Meta Keywords
              </label>
              <textarea
                rows={2}
                placeholder="Keywords separated by commas"
                value={form.metaKeywords}
                onChange={(e) => setForm({ ...form, metaKeywords: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
          </div>
        )}

        {/* Form Tabs Bar */}
        <div className="flex border-b border-slate-200 gap-1 overflow-x-auto text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'basic'
                ? 'border-[#007bff] text-[#007bff]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Basic Details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'overview'
                ? 'border-[#007bff] text-[#007bff]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('section1')}
            className={`px-4 py-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'section1'
                ? 'border-[#007bff] text-[#007bff]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Section 1
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('section2')}
            className={`px-4 py-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'section2'
                ? 'border-[#007bff] text-[#007bff]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Section 2
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('section3')}
            className={`px-4 py-2 border-b-2 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'section3'
                ? 'border-[#007bff] text-[#007bff]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Section 3
          </button>
        </div>

        {/* TAB 1: BASIC DETAILS */}
        {activeTab === 'basic' && (
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                >
                  {initialCategories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Internship Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Internship Name"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff] font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Sequence */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Sequence Number
                </label>
                <input
                  type="number"
                  value={form.sequence}
                  onChange={(e) => setForm({ ...form, sequence: Number(e.target.value) || 0 })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm font-mono focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Lifecycle Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                >
                  <option value="Active">Active</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Expired">Expired</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              {/* Publication Status */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Visibility
                </label>
                <select
                  value={form.isPublished ? 'published' : 'draft'}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.value === 'published' })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            {/* Banner Image */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Banner (Dimension : 1920 X 800)
              </label>
              <div className="flex items-center space-x-3 flex-wrap gap-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('banner', e)}
                  className="text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setMediaPickerField('banner')}
                  className="text-xs font-semibold text-[#007bff] hover:underline cursor-pointer"
                >
                  Select from Uploads
                </button>
                {form.banner && (
                  <div className="flex items-center space-x-2">
                    <img src={form.banner} alt="Banner Preview" className="h-8 w-16 object-cover rounded border" />
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, banner: '' })}
                      className="text-red-500 hover:text-red-700 text-xs"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Image */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Thumbnail (Dimension : 800 X 400)
              </label>
              <div className="flex items-center space-x-3 flex-wrap gap-y-2">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange('thumbnail', e)}
                  className="text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => setMediaPickerField('thumbnail')}
                  className="text-xs font-semibold text-[#007bff] hover:underline cursor-pointer"
                >
                  Select from Uploads
                </button>
                {form.thumbnail && (
                  <div className="flex items-center space-x-2">
                    <img src={form.thumbnail} alt="Thumbnail Preview" className="h-8 w-12 object-cover rounded border" />
                    <button
                      type="button"
                      onClick={() => setForm({ ...form, thumbnail: '' })}
                      className="text-red-500 hover:text-red-700 text-xs"
                      title="Remove image"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Brochure File */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Brochure (PDF Document)
              </label>
              <div className="flex items-center space-x-3">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileChange('brochure', e)}
                  className="text-xs text-slate-500 file:mr-3 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200 cursor-pointer"
                />
                {form.brochure && (
                  <span className="text-xs text-blue-600 font-mono">Brochure Attached</span>
                )}
              </div>
            </div>

            {/* YouTube Link & Auto Thumbnail */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                YouTube Link
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="https://youtu.be/..."
                  value={form.youtubeLink}
                  onChange={(e) => setForm({ ...form, youtubeLink: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                />
                <button
                  type="button"
                  onClick={handleGetYoutubeImage}
                  className="px-3 py-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded shadow-sm transition-colors cursor-pointer"
                >
                  Get Image
                </button>
              </div>
              {form.youtubeImage && (
                <div className="mt-2 flex items-center space-x-2">
                  <img src={form.youtubeImage} alt="YouTube Preview" className="h-10 w-16 object-cover rounded border" />
                  <span className="text-[11px] text-slate-500 font-mono">{form.youtubeImage}</span>
                </div>
              )}
            </div>

            {/* Short Detail / Subtitle */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Short Detail
              </label>
              <textarea
                rows={3}
                placeholder="Short detail summarizing the internship..."
                value={form.sortDetail}
                onChange={(e) => setForm({ ...form, sortDetail: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
          </div>
        )}

        {/* TAB 2: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-2 pt-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Overview Description
            </label>
            <RichTextEditor
              value={form.overview}
              onChange={(val) => setForm({ ...form, overview: val })}
              placeholder="Comprehensive internship curriculum, technologies, and career overview..."
            />
          </div>
        )}

        {/* TAB 3: SECTION 1 */}
        {activeTab === 'section1' && (
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 1 Title
              </label>
              <input
                type="text"
                placeholder="Section 1 Title"
                value={form.section1Title}
                onChange={(e) => setForm({ ...form, section1Title: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 1 Content
              </label>
              <RichTextEditor
                value={form.section1Content}
                onChange={(val) => setForm({ ...form, section1Content: val })}
                placeholder="Syllabus, modules, and weekly deliverables..."
              />
            </div>
          </div>
        )}

        {/* TAB 4: SECTION 2 */}
        {activeTab === 'section2' && (
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 2 Title
              </label>
              <input
                type="text"
                placeholder="Section 2 Title"
                value={form.section2Title}
                onChange={(e) => setForm({ ...form, section2Title: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 2 Content
              </label>
              <RichTextEditor
                value={form.section2Content}
                onChange={(val) => setForm({ ...form, section2Content: val })}
                placeholder="Live industry projects and case studies..."
              />
            </div>
          </div>
        )}

        {/* TAB 5: SECTION 3 */}
        {activeTab === 'section3' && (
          <div className="space-y-3 pt-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 3 Title
              </label>
              <input
                type="text"
                placeholder="Section 3 Title"
                value={form.section3Title}
                onChange={(e) => setForm({ ...form, section3Title: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Section 3 Content
              </label>
              <RichTextEditor
                value={form.section3Content}
                onChange={(val) => setForm({ ...form, section3Content: val })}
                placeholder="Certification, PPO, and placement assistance details..."
              />
            </div>
          </div>
        )}

        {/* Form Actions */}
        <div className="pt-4 border-t border-slate-200 flex items-center space-x-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center space-x-1.5 px-5 py-2 rounded bg-[#007bff] hover:bg-[#0069d9] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin mr-1" />
            ) : (
              <Save className="w-4 h-4 mr-1" />
            )}
            <span>Update Data</span>
          </button>
          <Link
            href="/admin/internships"
            className="px-4 py-2 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </Link>
        </div>
      </form>

      <MediaPickerModal
        isOpen={Boolean(mediaPickerField)}
        initialPath="/uploads/internship"
        onClose={() => setMediaPickerField(null)}
        onSelect={(url) => {
          if (mediaPickerField) {
            setForm((prev) => ({
              ...prev,
              [mediaPickerField]: url,
              ...(mediaPickerField === 'thumbnail' ? { image: url } : {}),
            }));
          }
        }}
      />
    </div>
  );
}
