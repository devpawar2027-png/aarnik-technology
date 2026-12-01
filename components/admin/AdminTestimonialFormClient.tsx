'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, AlertCircle, Star } from 'lucide-react';
import { AdminTestimonialItem } from '@/lib/management-service-phase2';

interface AdminTestimonialFormClientProps {
  initialTestimonial?: AdminTestimonialItem | null;
  isEdit?: boolean;
}

export default function AdminTestimonialFormClient({
  initialTestimonial,
  isEdit = false,
}: AdminTestimonialFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState<string>(initialTestimonial?.name || '');
  const [designation, setDesignation] = useState<string>(initialTestimonial?.designation || '');
  const [companyName, setCompanyName] = useState<string>(initialTestimonial?.companyName || '');
  const [review, setReview] = useState<string>(initialTestimonial?.review || '');
  const [rating, setRating] = useState<number>(initialTestimonial?.rating || 5);
  const [avatarUrl, setAvatarUrl] = useState<string>(initialTestimonial?.avatarUrl || '');
  const [companyLogoUrl, setCompanyLogoUrl] = useState<string>(initialTestimonial?.companyLogoUrl || '');
  const [sequence, setSequence] = useState<number>(initialTestimonial?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialTestimonial?.status || 'Active');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Client name is required.');
      return;
    }
    if (!review.trim()) {
      setErrorMessage('Testimonial review text is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: name.trim(),
      designation: designation.trim() || 'Client',
      companyName: companyName.trim(),
      review: review.trim(),
      rating: Number(rating) || 5,
      avatarUrl: avatarUrl.trim(),
      companyLogoUrl: companyLogoUrl.trim(),
      sequence: Number(sequence) || 0,
      status,
    };

    try {
      const url = isEdit && initialTestimonial ? `/api/admin/testimonials/${initialTestimonial.id}` : '/api/admin/testimonials';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save testimonial');
      }

      router.push('/admin/testimonials');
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
            href="/admin/testimonials"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Testimonials</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit Testimonial' : 'Add New Testimonial'}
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
          {/* Name & Designation & Company in grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Client Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Patel"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Designation / Role
              </label>
              <input
                type="text"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
                placeholder="e.g. Founder & CEO"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Saras Infotech"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
          </div>

          {/* Review Text */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Client Testimonial Review <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="What did the client say about our software engineering, team collaboration, or training delivery?"
              className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              required
            />
          </div>

          {/* Rating */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
              Star Rating (1 - 5)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 text-amber-400 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-gray-700 ml-2">{rating} of 5 Stars</span>
            </div>
          </div>

          {/* Avatar URL & Logo URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Client Photo / Avatar URL
              </label>
              <input
                type="text"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://... or /uploads/testimonial/avatar.jpg"
                className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                Company Logo URL (Optional)
              </label>
              <input
                type="text"
                value={companyLogoUrl}
                onChange={(e) => setCompanyLogoUrl(e.target.value)}
                placeholder="https://... or /uploads/client/logo.png"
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
            href="/admin/testimonials"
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
                <span>{isEdit ? 'Update Testimonial' : 'Save Testimonial'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
