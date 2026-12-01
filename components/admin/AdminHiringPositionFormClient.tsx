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
import { AdminHiringPosition } from '@/lib/management-service';

interface AdminHiringPositionFormClientProps {
  initialPosition?: AdminHiringPosition | null;
  isEditMode?: boolean;
}

export default function AdminHiringPositionFormClient({
  initialPosition,
  isEditMode = false,
}: AdminHiringPositionFormClientProps) {
  const router = useRouter();

  const [showMeta, setShowMeta] = useState<boolean>(true);

  // Form State
  const [title, setTitle] = useState(initialPosition?.title || '');
  const [slug, setSlug] = useState(initialPosition?.slug || '');
  const [department, setDepartment] = useState(initialPosition?.department || 'Engineering');
  const [location, setLocation] = useState(initialPosition?.location || 'Ahmedabad, Gujarat (On-site)');
  const [type, setType] = useState(initialPosition?.type || 'Full-Time');
  const [experienceLevel, setExperienceLevel] = useState(initialPosition?.experienceLevel || '2 - 4 Years');
  const [salaryRange, setSalaryRange] = useState(initialPosition?.salaryRange || '₹35,000 - ₹55,000 / month');
  const [vacancies, setVacancies] = useState<number>(initialPosition?.vacancies || 2);
  const [description, setDescription] = useState(initialPosition?.description || '');
  const [requirementsText, setRequirementsText] = useState(
    initialPosition?.requirements?.join('\n') || 'Strong proficiency in modern JavaScript & TypeScript\nHands-on experience with Next.js or React\nGood communication and team skills'
  );
  const [responsibilitiesText, setResponsibilitiesText] = useState(
    initialPosition?.responsibilities?.join('\n') || 'Develop high-performance web applications\nCollaborate with UX/UI designers\nMaintain automated CI/CD and unit tests'
  );
  const [sequence, setSequence] = useState<number>(initialPosition?.sequence || 0);
  const [status, setStatus] = useState<'Active' | 'Inactive'>(initialPosition?.status || 'Active');

  // Meta State
  const [metaAuthor, setMetaAuthor] = useState(initialPosition?.metaAuthor || 'Aarnik Technology');
  const [metaTitle, setMetaTitle] = useState(initialPosition?.metaTitle || '');
  const [metaKeywords, setMetaKeywords] = useState(initialPosition?.metaKeywords || '');
  const [metaDescription, setMetaDescription] = useState(initialPosition?.metaDescription || '');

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
      setErrorMessage('Position Title is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    const reqArray = requirementsText.split('\n').map((r) => r.trim()).filter(Boolean);
    const respArray = responsibilitiesText.split('\n').map((r) => r.trim()).filter(Boolean);

    const payload = {
      title: title.trim(),
      slug: slug.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      department: department.trim(),
      location: location.trim(),
      type: type.trim(),
      experienceLevel: experienceLevel.trim(),
      salaryRange: salaryRange.trim(),
      vacancies: Number(vacancies) || 1,
      description: description.trim(),
      requirements: reqArray,
      responsibilities: respArray,
      sequence: Number(sequence) || 0,
      status,
      metaAuthor: metaAuthor.trim(),
      metaTitle: metaTitle.trim(),
      metaKeywords: metaKeywords.trim(),
      metaDescription: metaDescription.trim(),
    };

    try {
      const endpoint = isEditMode
        ? `/api/admin/hiring/positions/${initialPosition?.id}`
        : '/api/admin/hiring/positions';
      const method = isEditMode ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save position');
      }

      setSuccessMessage(
        isEditMode ? 'Position updated successfully!' : 'Position created successfully!'
      );
      setTimeout(() => {
        router.push('/admin/hiring/positions');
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
            <Link href="/admin/hiring/positions" className="hover:underline">Hiring Positions</Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{isEditMode ? 'Edit Position' : 'Add Position'}</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {isEditMode ? `Edit Position: ${initialPosition?.title}` : 'Add Hiring Position'}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/hiring/positions"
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
                  placeholder="Enter position career SEO title"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Meta Keywords</label>
                <input
                  type="text"
                  value={metaKeywords}
                  onChange={(e) => setMetaKeywords(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
                  placeholder="jobs in ahmedabad, IT hiring, software engineer vacancy"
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
                  placeholder="Career vacancy snippet for search engines..."
                />
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: Position Information */}
        <div className="bg-white rounded border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4 text-xs">
          <h2 className="font-bold text-slate-800 text-sm pb-2 border-b border-slate-100">
            Position Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Position Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. Graphic Designer, Full Stack Developer"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder="graphic-designer"
                className="w-full border border-slate-300 rounded px-3 py-1.5 bg-slate-50 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Department</label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="e.g. Engineering, Creative & Design, Marketing"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ahmedabad, Gujarat (On-site)"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Employment Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 bg-white focus:outline-none focus:border-blue-500"
              >
                <option value="Full-Time">Full-Time</option>
                <option value="Part-Time">Part-Time</option>
                <option value="Contract">Contract</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Experience Level</label>
              <input
                type="text"
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                placeholder="e.g. 1 - 3 Years, 3 - 5 Years, Freshers"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Salary Range</label>
              <input
                type="text"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                placeholder="e.g. ₹30,000 - ₹45,000 / month"
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Vacancies Count</label>
              <input
                type="number"
                value={vacancies}
                onChange={(e) => setVacancies(parseInt(e.target.value, 10) || 1)}
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Role Overview & Summary</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of the role expectations and impact..."
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Candidate Requirements (One per line)
              </label>
              <textarea
                rows={4}
                value={requirementsText}
                onChange={(e) => setRequirementsText(e.target.value)}
                placeholder="Enter each requirement on a separate line..."
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 font-mono text-xs"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">
                Core Responsibilities (One per line)
              </label>
              <textarea
                rows={4}
                value={responsibilitiesText}
                onChange={(e) => setResponsibilitiesText(e.target.value)}
                placeholder="Enter each responsibility on a separate line..."
                className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 font-mono text-xs"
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
            <span>{isEditMode ? 'Update Position' : 'Save Position'}</span>
          </button>

          <Link
            href="/admin/hiring/positions"
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded text-xs"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
