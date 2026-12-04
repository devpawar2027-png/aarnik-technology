'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import RichTextEditor from '@/components/admin/RichTextEditor';
import MediaPickerModal from '@/components/admin/MediaPickerModal';
import { ALLOWED_IMAGE_ACCEPT } from '@/lib/resolve-image';

export default function AdminAddInternshipPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [mediaPickerField, setMediaPickerField] = useState<'banner' | 'thumbnail' | 'image' | 'youtubeImage' | null>(null);

  // Toggle for Meta Details (collapsed by default, click opens it)
  const [metaDetailsOpen, setMetaDetailsOpen] = useState(false);

  // Active Tab: 'basic' | 'overview' | 'section1' | 'section2' | 'section3'
  const [activeTab, setActiveTab] = useState<'basic' | 'overview' | 'section1' | 'section2' | 'section3'>('basic');

  // Form State matching exact AkashSir admin screenshot
  const [form, setForm] = useState({
    // Meta Details
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
    slug: '',

    // Basic Details
    title: '',
    categoryId: '1',
    banner: '',
    thumbnail: '',
    image: '',
    brochure: '',
    youtubeImage: '',
    youtubeLink: '',
    sortDetail: '',

    // Overview Tab
    overview: '',

    // Section 1: Includes
    section1Title: 'Includes',
    section1Content: '',

    // Section 2: Prerequisites
    section2Title: 'Prerequisites',
    section2Content: '',

    // Section 3: Offers (Sidebar)
    section3Title: 'Offers (Sidebar)',
    section3Content: '',
  });

  // Calculate word count
  const countWords = (text: string) => {
    if (!text || !text.trim()) return 0;
    return text.trim().split(/\s+/).length;
  };

  useEffect(() => {
    fetch('/api/admin/internship-categories')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) {
          setCategories(data.data);
          if (data.data.length > 0) {
            setForm((prev) => ({ ...prev, categoryId: String(data.data[0].id) }));
          }
        }
      })
      .catch((e) => console.error(e));
  }, []);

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
    // For images, optimize size using canvas to prevent giant payloads and MySQL disconnects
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

  // Auto-generate SEO URL from title
  const handleTitleChange = (val: string) => {
    setForm((prev) => {
      const generatedSlug = val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      return {
        ...prev,
        title: val,
        slug: prev.slug === '' || prev.slug === prev.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
          ? generatedSlug
          : prev.slug,
        metaTitle: prev.metaTitle === '' ? `${val} in Ahmedabad | Aarnik Technology` : prev.metaTitle,
      };
    });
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

    const slugToUse = form.slug.trim() || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const chosenMedia = form.thumbnail || form.image || form.banner || '';
    const catIdNum = Number(form.categoryId) || (categories.length > 0 ? Number(categories[0].id) : 1);

    const payload = {
      ...form,
      slug: slugToUse,
      shortDescription: form.sortDetail || `${form.title} live project training at Aarnik Technology.`,
      categoryId: catIdNum,
      status: 'Active',
      isPublished: true,
      image: chosenMedia,
      banner: form.banner || chosenMedia,
      thumbnail: form.thumbnail || form.image || chosenMedia,
    };

    try {
      const res = await fetch('/api/admin/internships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to create internship.');
      }

      setSuccess('Internship posted successfully! Redirecting...');
      setTimeout(() => {
        router.push('/admin/internships');
        router.refresh();
      }, 1000);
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
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800 tracking-tight">
          Add Internship
        </h1>
        <Link
          href="/admin/internships"
          className="inline-flex items-center px-3.5 py-1.5 rounded bg-[#009fa6] hover:bg-[#008b91] text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
        >
          <Eye className="w-4 h-4 mr-1.5" />
          <span>View Data</span>
        </Link>
      </div>

      {error && (
        <div className="p-3.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-sm flex items-center">
          <AlertCircle className="w-5 h-5 mr-2 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center">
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
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Meta Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Meta Title"
                value={form.metaTitle}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
              <div className="text-[11px] text-red-600 font-semibold mt-1">
                Word Count : {countWords(form.metaTitle)}/60
              </div>
            </div>

            {/* Meta Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Meta Description <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="Meta Description"
                value={form.metaDescription}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-[#007bff]"
              />
              <div className="text-[11px] text-red-600 font-semibold mt-1">
                Word Count : {countWords(form.metaDescription)}/160
              </div>
            </div>

            {/* Meta Keywords */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Meta Keywords <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                placeholder="python internship in ahmedabad, python training, django development"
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
            { id: 'overview', label: 'Overview' },
            { id: 'section1', label: 'Section 1' },
            { id: 'section2', label: 'Section 2' },
            { id: 'section3', label: 'Section 3' },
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
              {/* Row 1: Name, Category, Banner, Thumbnail */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={form.categoryId}
                    onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff] bg-white"
                  >
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Banner</label>
                  <input
                    type="file"
                    accept={ALLOWED_IMAGE_ACCEPT}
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
                    Size : 1920 * 650
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Thumbnail</label>
                  <input
                    type="file"
                    accept={ALLOWED_IMAGE_ACCEPT}
                    onChange={(e) => handleFileChange('thumbnail', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('thumbnail')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 500 * 500
                  </div>
                </div>
              </div>

              {/* Row 2: Image, Brochure, Youtube Image, Youtube Link */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Image</label>
                  <input
                    type="file"
                    accept={ALLOWED_IMAGE_ACCEPT}
                    onChange={(e) => handleFileChange('image', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaPickerField('image')}
                    className="mt-1 text-[11px] font-semibold text-[#007bff] hover:underline cursor-pointer"
                  >
                    Select from Uploads
                  </button>
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 500 * 500
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Brochure</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileChange('brochure', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <div className="text-[11px] text-red-600 font-bold mt-1">
                    Size : 5kb
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Youtube Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileChange('youtubeImage', e)}
                    className="w-full text-xs border border-slate-300 rounded p-1 bg-white cursor-pointer"
                  />
                  <div className="flex items-center space-x-1 text-[11px] mt-1">
                    <button
                      type="button"
                      onClick={handleGetYoutubeImage}
                      className="text-[#007bff] hover:underline cursor-pointer"
                    >
                      Get Youtube Image
                    </button>
                    <span className="text-red-600 font-bold">Size : 500 * 500</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Youtube Link</label>
                  <input
                    type="text"
                    placeholder="https://youtu.be/jf4-3x7ybNc"
                    value={form.youtubeLink}
                    onChange={(e) => setForm({ ...form, youtubeLink: e.target.value })}
                    className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                  />
                </div>
              </div>

              {/* Row 3: Sort Detail */}
              <div className="max-w-xs">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Sort Detail
                </label>
                <input
                  type="text"
                  placeholder="Sort Detail"
                  value={form.sortDetail}
                  onChange={(e) => setForm({ ...form, sortDetail: e.target.value })}
                  className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-[#007bff]"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Overview */}
          {activeTab === 'overview' && (
            <RichTextEditor
              label="Overview"
              value={form.overview}
              onChange={(val) => setForm({ ...form, overview: val })}
              placeholder="Enter detailed program overview, who can join, and key technology highlights..."
            />
          )}

          {/* TAB 3: Section 1 */}
          {activeTab === 'section1' && (
            <RichTextEditor
              label="Includes"
              value={form.section1Content}
              onChange={(val) => setForm({ ...form, section1Content: val })}
              placeholder="Enter what this internship includes (Curriculum, Modules, Syllabus topics)..."
            />
          )}

          {/* TAB 4: Section 2 */}
          {activeTab === 'section2' && (
            <RichTextEditor
              label="Prerequisites"
              value={form.section2Content}
              onChange={(val) => setForm({ ...form, section2Content: val })}
              placeholder="Enter technical prerequisites, tools, and eligibility..."
            />
          )}

          {/* TAB 5: Section 3 */}
          {activeTab === 'section3' && (
            <RichTextEditor
              label="Offers (Sidebar)"
              value={form.section3Content}
              onChange={(val) => setForm({ ...form, section3Content: val })}
              placeholder="Enter special offers, placement perks, and sidebar benefits..."
            />
          )}
        </div>

        {/* Action Buttons matching AkashSir screenshot: [ Add Data ] (blue) and [ View Data ] (teal) */}
        <div className="flex items-center space-x-2 pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-1.5 rounded bg-[#007bff] hover:bg-blue-600 text-white text-xs font-medium shadow-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Adding Data...' : 'Add Data'}
          </button>
          <Link
            href="/admin/internships"
            className="px-4 py-1.5 rounded bg-[#009fa6] hover:bg-[#008b91] text-white text-xs font-medium shadow-sm transition-all"
          >
            View Data
          </Link>
        </div>
      </form>

      <MediaPickerModal
        isOpen={Boolean(mediaPickerField)}
        initialPath="/uploads/internship"
        onClose={() => setMediaPickerField(null)}
        onSelect={(url) => {
          if (!mediaPickerField) return;
          setForm((prev) => ({
            ...prev,
            [mediaPickerField]: url,
            ...(mediaPickerField === 'thumbnail' ? { image: url } : {}),
          }));
        }}
      />
    </div>
  );
}
