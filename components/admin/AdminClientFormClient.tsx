'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, AlertCircle } from 'lucide-react';
import { AdminClientItem } from '@/lib/management-service-phase2';

interface AdminClientFormClientProps {
  initialClient?: AdminClientItem | null;
  isEdit?: boolean;
}

export default function AdminClientFormClient({
  initialClient,
  isEdit = false,
}: AdminClientFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState<string>(initialClient?.name || '');
  const [imageUrl, setImageUrl] = useState<string>(initialClient?.imageUrl || '');
  const [websiteUrl, setWebsiteUrl] = useState<string>(initialClient?.websiteUrl || '');
  const [industry, setIndustry] = useState<string>(initialClient?.industry || 'Technology');
  const [description, setDescription] = useState<string>(initialClient?.description || '');
  const [sequence, setSequence] = useState<number>(initialClient?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialClient?.status || 'Active');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Client company name is required.');
      return;
    }
    if (!imageUrl.trim()) {
      setErrorMessage('Client logo image URL is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: name.trim(),
      imageUrl: imageUrl.trim(),
      websiteUrl: websiteUrl.trim(),
      industry: industry.trim(),
      description: description.trim(),
      sequence: Number(sequence) || 0,
      status,
    };

    try {
      const url = isEdit && initialClient ? `/api/admin/clients/${initialClient.id}` : '/api/admin/clients';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save client');
      }

      router.push('/admin/clients');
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
            href="/admin/clients"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Clients</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit Client' : 'Add New Client'}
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
          {/* Name & Industry in 2 columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Client Brand / Company Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Best Voyage or Saras Infotech"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Industry Domain
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Travel & Tours, Healthcare, Fintech"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
          </div>

          {/* Logo URL with Live Preview */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Client Logo Image URL <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or /uploads/client/logo.png"
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              required
            />
            {imageUrl && (
              <div className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded inline-block">
                <span className="block text-[11px] font-medium text-gray-500 mb-1">Logo Preview:</span>
                <div className="w-28 h-12 rounded border border-gray-300 p-1 bg-white flex items-center justify-center">
                  <img
                    src={imageUrl}
                    alt="Client Logo"
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://placehold.co/120x60?text=Invalid+Logo';
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Website URL */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Client Website URL (Optional)
            </label>
            <input
              type="text"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              placeholder="https://..."
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Partnership Summary (Optional)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Key project delivered, business vertical, engagement span..."
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
            />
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
            href="/admin/clients"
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
                <span>{isEdit ? 'Update Client' : 'Save Client'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
