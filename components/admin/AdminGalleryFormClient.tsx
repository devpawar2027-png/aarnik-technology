'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { AdminGalleryItem, AdminGalleryCategory } from '@/lib/management-service-phase2';

interface AdminGalleryFormClientProps {
  initialItem?: AdminGalleryItem | null;
  categories: AdminGalleryCategory[];
  isEdit?: boolean;
}

export default function AdminGalleryFormClient({
  initialItem,
  categories,
  isEdit = false,
}: AdminGalleryFormClientProps) {
  const router = useRouter();

  const [categoryId, setCategoryId] = useState<number>(
    initialItem?.categoryId || (categories.length > 0 ? categories[0].id : 1)
  );
  const [caption, setCaption] = useState<string>(initialItem?.caption || '');
  const [fileUrl, setFileUrl] = useState<string>(initialItem?.fileUrl || '');
  const [altText, setAltText] = useState<string>(initialItem?.altText || '');
  const [sequence, setSequence] = useState<number>(initialItem?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialItem?.status || 'Active');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fileUrl.trim()) {
      setErrorMessage('Please provide an image URL or choose a photo.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      categoryId: Number(categoryId),
      caption: caption.trim() || 'Gallery Image',
      fileUrl: fileUrl.trim(),
      altText: altText.trim() || caption.trim(),
      sequence: Number(sequence) || 0,
      status,
    };

    try {
      const url = isEdit && initialItem ? `/api/admin/gallery/${initialItem.id}` : '/api/admin/gallery';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save gallery item');
      }

      router.push('/admin/gallery');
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
            href="/admin/gallery"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Gallery</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit Gallery Photo' : 'Add New Gallery Photo'}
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
          {/* Category Selection */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(Number(e.target.value))}
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              required
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Caption */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Caption / Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="e.g. Workplace floor or Team Hackathon 2026"
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              required
            />
          </div>

          {/* Image File URL & Live Preview */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Image File URL / Path <span className="text-red-500">*</span>
            </label>
            <div className="space-y-2">
              <input
                type="text"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                placeholder="https://... or /uploads/gallery/my-photo.jpg"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                required
              />
              <p className="text-[11px] text-gray-500">
                Enter an image URL or choose a file from your uploads repository.
              </p>

              {/* Quick sample pickers */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="text-gray-500 text-[11px]">Quick Samples:</span>
                <button
                  type="button"
                  onClick={() =>
                    setFileUrl(
                      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'
                    )
                  }
                  className="text-[11px] text-[#0088cc] hover:underline"
                >
                  Office Floor
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFileUrl(
                      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'
                    )
                  }
                  className="text-[11px] text-[#0088cc] hover:underline"
                >
                  Team Collaboration
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFileUrl(
                      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
                    )
                  }
                  className="text-[11px] text-[#0088cc] hover:underline"
                >
                  Celebration Event
                </button>
              </div>

              {/* Image preview box */}
              {fileUrl && (
                <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded">
                  <span className="block text-[11px] font-medium text-gray-500 mb-1.5">
                    Live Preview:
                  </span>
                  <div className="relative w-48 h-32 rounded border border-gray-300 overflow-hidden bg-black/5">
                    <img
                      src={fileUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://placehold.co/600x400?text=Invalid+Image+URL';
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Alt Text */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Alt Text (SEO & Accessibility)
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="e.g. Aarnik Technology modern software development office"
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
          </div>

          {/* Sequence and Status in 2 columns */}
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
              <p className="text-[11px] text-gray-500 mt-1">Lower numbers appear first.</p>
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
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-2.5">
          <Link
            href="/admin/gallery"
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
                <span>{isEdit ? 'Update Photo' : 'Save Photo'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
