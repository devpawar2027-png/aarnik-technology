'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, AlertCircle } from 'lucide-react';
import { AdminOurAppItem } from '@/lib/management-service-phase2';

interface AdminOurAppFormClientProps {
  initialApp?: AdminOurAppItem | null;
  isEdit?: boolean;
}

export default function AdminOurAppFormClient({
  initialApp,
  isEdit = false,
}: AdminOurAppFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState<string>(initialApp?.name || '');
  const [slug, setSlug] = useState<string>(initialApp?.slug || '');
  const [icon, setIcon] = useState<string>(initialApp?.icon || '');
  const [category, setCategory] = useState<string>(initialApp?.category || 'Productivity');
  const [shortDescription, setShortDescription] = useState<string>(initialApp?.shortDescription || '');
  const [fullDescription, setFullDescription] = useState<string>(initialApp?.fullDescription || '');
  const [playStoreUrl, setPlayStoreUrl] = useState<string>(initialApp?.playStoreUrl || '');
  const [appStoreUrl, setAppStoreUrl] = useState<string>(initialApp?.appStoreUrl || '');
  const [websiteUrl, setWebsiteUrl] = useState<string>(initialApp?.websiteUrl || '');
  const [sequence, setSequence] = useState<number>(initialApp?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialApp?.status || 'Active');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEdit && !slug) {
      setSlug(
        val
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '')
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Application name is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: name.trim(),
      slug: slug.trim() || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      icon: icon.trim(),
      category: category.trim(),
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription.trim(),
      playStoreUrl: playStoreUrl.trim(),
      appStoreUrl: appStoreUrl.trim(),
      websiteUrl: websiteUrl.trim(),
      sequence: Number(sequence) || 0,
      status,
    };

    try {
      const url = isEdit && initialApp ? `/api/admin/our-apps/${initialApp.id}` : '/api/admin/our-apps';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save application');
      }

      router.push('/admin/our-apps');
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
            href="/admin/our-apps"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Our Apps</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit Application' : 'Add New Application'}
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
          {/* App Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Application Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Aarnik Student Portal"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Education, Utilities"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
          </div>

          {/* App Icon URL with preview */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              App Icon URL
            </label>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="https://... or /uploads/app-icon.png"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
              {icon && (
                <div className="w-10 h-10 rounded border border-gray-300 overflow-hidden shrink-0 bg-gray-50 flex items-center justify-center">
                  <img
                    src={icon}
                    alt="Icon Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://placehold.co/100x100?text=App';
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Short Description / Subtitle
            </label>
            <input
              type="text"
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="e.g. Mobile LMS & attendance management for student interns"
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Full Application Description
            </label>
            <textarea
              rows={3}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              placeholder="Comprehensive details on features, offline capabilities, security..."
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
          </div>

          {/* Store URLs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Google Play Store URL
              </label>
              <input
                type="text"
                value={playStoreUrl}
                onChange={(e) => setPlayStoreUrl(e.target.value)}
                placeholder="https://play.google.com/store/apps/details?id=..."
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Apple App Store URL
              </label>
              <input
                type="text"
                value={appStoreUrl}
                onChange={(e) => setAppStoreUrl(e.target.value)}
                placeholder="https://apps.apple.com/app/id..."
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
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
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-2.5">
          <Link
            href="/admin/our-apps"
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
                <span>{isEdit ? 'Update Application' : 'Save Application'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
