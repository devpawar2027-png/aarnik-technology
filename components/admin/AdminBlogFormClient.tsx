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
import { AdminBlogPost, AdminBlogCategory } from '@/lib/management-service';

interface AdminBlogFormClientProps {
  initialPost?: AdminBlogPost | null;
  categories: AdminBlogCategory[];
  isEditMode?: boolean;
}

export default function AdminBlogFormClient({
  initialPost,
  categories,
  isEditMode = false,
}: AdminBlogFormClientProps) {
  const router = useRouter();

  const [showMeta, setShowMeta] = useState<boolean>(true);

  // Form State
  const [title, setTitle] = useState(initialPost?.title || '');
  const [slug, setSlug] = useState(initialPost?.slug || '');
  const [categoryId, setCategoryId] = useState<number>(
    initialPost?.categoryId || (categories.length > 0 ? categories[0].id : 1)
  );
  const [authorName, setAuthorName] = useState(initialPost?.authorName || 'Akash Padhiyar');
  const [authorRole, setAuthorRole] = useState(initialPost?.authorRole || 'Chief Technology Officer');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt || '');
  const [content, setContent] = useState(initialPost?.content || '');
  const [featuredImage, setFeaturedImage] = useState(
    initialPost?.featuredImage ||
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  );
  const [readTime, setReadTime] = useState(initialPost?.readTime || '5 min read');
  const [displayDate, setDisplayDate] = useState(initialPost?.displayDate || '25-11-2026');
  const [sequence, setSequence] = useState<number>(initialPost?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialPost?.status || 'Active');

  // Meta State
  const [metaAuthor, setMetaAuthor] = useState(initialPost?.metaAuthor || 'Aarnik Technology');
  const [metaTitle, setMetaTitle] = useState(initialPost?.metaTitle || '');
  const [metaKeywords, setMetaKeywords] = useState(initialPost?.metaKeywords || '');
  const [metaDescription, setMetaDescription] = useState(initialPost?.metaDescription || '');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEditMode && (!slug || slug === title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))) {
      setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMessage('Post Title is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const selectedCategoryObj = categories.find((c) => c.id === Number(categoryId));

    const payload = {
      title: title.trim(),
      slug: slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      categoryId: Number(categoryId),
      category: {
        id: Number(categoryId),
        name: selectedCategoryObj?.name || 'General',
        slug: selectedCategoryObj?.slug || 'general',
      },
      authorName: authorName.trim(),
      authorRole: authorRole.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      featuredImage: featuredImage.trim(),
      readTime: readTime.trim(),
      displayDate: displayDate.trim(),
      sequence: Number(sequence) || 0,
      status,
      metaAuthor: metaAuthor.trim(),
      metaTitle: metaTitle.trim(),
      metaKeywords: metaKeywords.trim(),
      metaDescription: metaDescription.trim(),
    };

    try {
      const endpoint = isEditMode
        ? `/api/admin/blog/${initialPost?.id}`
        : '/api/admin/blog';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save blog post');
      }

      setSuccessMessage(
        isEditMode ? 'Blog post updated successfully!' : 'Blog post created successfully!'
      );
      setTimeout(() => {
        router.push('/admin/blog');
        router.refresh();
      }, 800);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen p-4 sm:p-6 text-slate-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <Link href="/admin" className="hover:underline">Admin</Link>
            <span>/</span>
            <Link href="/admin/blog" className="hover:underline">Blog</Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{isEditMode ? 'Edit Article' : 'Add Article'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isEditMode ? `Edit Blog: ${initialPost?.title}` : 'Add Blog Article'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/blog"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded shadow-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>View Data</span>
          </Link>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* SECTION 1: Meta Details (Collapsible) */}
        <div className="bg-white rounded border border-slate-200 shadow-sm overflow-hidden">
          <button
            type="button"
            onClick={() => setShowMeta(!showMeta)}
            className="w-full px-4 py-3 bg-slate-50 flex items-center justify-between border-b border-slate-200 text-left font-bold text-slate-800 text-xs sm:text-sm hover:bg-slate-100 transition-colors"
          >
            <span>Meta Details & SEO Configuration</span>
            {showMeta ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
          </button>

          {showMeta && (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Meta Author</label>
                <input
                  type="text"
                  value={metaAuthor}
                  onChange={(e) => setMetaAuthor(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  placeholder="Aarnik Technology"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block font-semibold text-slate-700">Meta Title</label>
                  <span className={`text-[10px] ${metaTitle.length > 60 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {metaTitle.length} / 60
                  </span>
                </div>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  placeholder="Enter article SEO title"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  placeholder="laravel 2026, php framework, full stack, web architecture"
                />
              </div>

              <div className="md:col-span-2">
                <div className="flex justify-between items-center mb-1">
                  <label className="block font-semibold text-slate-700">Meta Description</label>
                  <span className={`text-[10px] ${metaDescription.length > 160 ? 'text-amber-600 font-bold' : 'text-slate-400'}`}>
                    {metaDescription.length} / 160
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  placeholder="Article meta description for Google search snippets..."
                />
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: Article Information */}
        <div className="bg-white rounded border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4 text-xs">
          <h2 className="font-bold text-slate-800 text-sm pb-2 border-b border-slate-100">
            Article Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(Number(e.target.value))}
                className="w-full border border-slate-300 rounded px-3 py-1.5 bg-white focus:outline-none focus:border-blue-500"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Article Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Why Laravel is the Best Framework in 2026"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="why-laravel-best-framework-2026"
                className="w-full border border-slate-300 rounded px-3 py-1.5 bg-slate-50 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Author Name</label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Akash Padhiyar"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Author Role / Designation</label>
              <input
                type="text"
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                placeholder="e.g. Chief Technology Officer"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Publish Date (DD-MM-YYYY)</label>
              <input
                type="text"
                value={displayDate}
                onChange={(e) => setDisplayDate(e.target.value)}
                placeholder="25-11-2026"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Read Time Estimate</label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                placeholder="6 min read"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Featured Image URL</label>
              <input
                type="url"
                value={featuredImage}
                onChange={(e) => setFeaturedImage(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Excerpt / Summary</label>
              <input
                type="text"
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                placeholder="Short 1-2 sentence overview for blog feed cards"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Full Article Content</label>
              <textarea
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write or paste full markdown/article content here..."
                className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500 leading-relaxed font-sans"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Sequence Number</label>
              <input
                type="number"
                value={sequence}
                onChange={(e) => setSequence(parseInt(e.target.value, 10) || 0)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as 'Active' | 'Inactive')}
                className="w-full border border-slate-300 rounded px-3 py-1.5 bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Buttons Bar */}
        <div className="flex items-center gap-2 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 bg-[#007bff] hover:bg-[#0069d9] text-white font-semibold rounded text-xs shadow-sm flex items-center gap-2 disabled:opacity-50"
          >
            {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{isEditMode ? 'Update Article' : 'Save Article'}</span>
          </button>

          <Link
            href="/admin/blog"
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded text-xs"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
