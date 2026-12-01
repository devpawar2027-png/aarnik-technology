'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import type { JobOpeningData } from '@/lib/types';

interface CareerListingClientProps {
  jobs: JobOpeningData[];
}

export default function CareerListingClient({ jobs }: CareerListingClientProps) {
  // Modal state for direct "Apply Now" action
  const [selectedJob, setSelectedJob] = useState<JobOpeningData | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);

  const [modalForm, setModalForm] = useState({
    applicantName: '',
    email: '',
    phone: '',
    experience: '2 - 3 Years',
    resumeUrl: '',
    coverLetter: '',
  });

  const openApplyModal = (job: JobOpeningData) => {
    setSelectedJob(job);
    setIsApplying(true);
    setApplySuccess(false);
    setApplyError(null);
  };

  const closeApplyModal = () => {
    setIsApplying(false);
    setSelectedJob(null);
  };

  const handleModalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;

    setApplyError(null);
    setApplySuccess(false);

    if (!modalForm.applicantName.trim()) {
      setApplyError('Please enter your full name.');
      return;
    }
    if (!modalForm.email.trim() || !modalForm.email.includes('@')) {
      setApplyError('Please provide a valid email address.');
      return;
    }
    if (!modalForm.phone.trim() || modalForm.phone.length < 8) {
      setApplyError('Please provide a valid contact number.');
      return;
    }

    setApplyLoading(true);

    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          ...modalForm,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit application.');
      }

      setApplySuccess(true);
      setModalForm({
        applicantName: '',
        email: '',
        phone: '',
        experience: '2 - 3 Years',
        resumeUrl: '',
        coverLetter: '',
      });
    } catch (err: any) {
      setApplyError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setApplyLoading(false);
    }
  };

  // 1. Empty State
  if (!jobs || jobs.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-[#0B3D91] flex items-center justify-center mx-auto mb-4">
          <Briefcase className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">No Active Openings Currently</h3>
        <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
          We are not actively recruiting for this category at the moment. You can still submit a general inquiry or explore our student internship programs.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            href="/internship-list"
            className="px-5 py-2.5 rounded-lg bg-[#EF4444] text-white text-xs font-bold shadow-xs hover:bg-red-600 transition-colors"
          >
            Explore Internships
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:border-[#0B3D91] hover:text-[#0B3D91] transition-colors"
          >
            Contact HR
          </Link>
        </div>
      </div>
    );
  }

  // 2. Normal Listing State (Matching Screenshot 2: 3 Cards Per Row)
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {jobs.map((job) => {
          const bannerImage =
            job.image ||
            job.banner ||
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80';

          return (
            <div
              key={job.slug}
              className="group bg-white rounded-xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* 1. Job Card Promotional Banner Image (Aspect Ratio 16:9 / Top Image) */}
                <div className="relative h-48 sm:h-52 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={bannerImage}
                    alt={job.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  
                  {/* Department & Type Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-[#0B3D91]/95 text-white text-[11px] font-bold px-3 py-1 rounded-md shadow-xs backdrop-blur-xs">
                      {job.department}
                    </span>
                    <span className="bg-white/95 text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-md shadow-xs backdrop-blur-xs">
                      {job.type}
                    </span>
                  </div>
                </div>

                {/* 2. Card Content Body */}
                <div className="p-6 space-y-3.5">
                  {/* Job Title with Dark Blue Typography */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B3D91] hover:text-[#EF4444] transition-colors leading-snug">
                    <Link href={`/careers/${job.slug}`}>{job.title}</Link>
                  </h3>

                  {/* Location & Experience Metadata */}
                  <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs text-slate-500">
                    <span className="inline-flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1 text-[#EF4444] shrink-0" />
                      <span>{job.location}</span>
                    </span>
                    <span className="inline-flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1 text-slate-400 shrink-0" />
                      <span>{job.experienceLevel}</span>
                    </span>
                  </div>

                  {/* Short Job Description */}
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {job.description}
                  </p>
                </div>
              </div>

              {/* 3. Action Buttons (View Details & Apply Now Matching Reference) */}
              <div className="p-6 pt-0 border-t border-slate-100 flex items-center justify-between gap-3 mt-4">
                {/* View Details Action */}
                <Link
                  href={`/careers/${job.slug}`}
                  className="flex-1 text-center py-2.5 px-3 rounded-lg border border-[#0B3D91] text-[#0B3D91] hover:bg-blue-50 font-bold text-xs transition-colors"
                >
                  View Details
                </Link>

                {/* Apply Now Action */}
                <button
                  type="button"
                  onClick={() => openApplyModal(job)}
                  className="flex-1 text-center py-2.5 px-3 rounded-lg bg-[#EF4444] hover:bg-red-600 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  Apply Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Direct Apply Now Modal */}
      {isApplying && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-150 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              type="button"
              onClick={closeApplyModal}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="pr-8 mb-5">
              <span className="text-[11px] font-bold text-[#EF4444] uppercase tracking-wider">
                Direct Application
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-0.5">
                Apply for {selectedJob.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {selectedJob.department} &bull; {selectedJob.location}
              </p>
            </div>

            {/* Success State Alert */}
            {applySuccess ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-base">Application Submitted Successfully!</h4>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  Thank you for applying to Aarnik Technology. Our technical recruitment team will review your credentials and contact you within 48 hours.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              /* Application Form */
              <form onSubmit={handleModalSubmit} className="space-y-3.5">
                {applyError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                    <span>{applyError}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={modalForm.applicantName}
                    onChange={(e) => setModalForm({ ...modalForm, applicantName: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="rahul@example.com"
                      value={modalForm.email}
                      onChange={(e) => setModalForm({ ...modalForm, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={modalForm.phone}
                      onChange={(e) => setModalForm({ ...modalForm, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Experience Level
                    </label>
                    <select
                      value={modalForm.experience}
                      onChange={(e) => setModalForm({ ...modalForm, experience: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] bg-white text-slate-700"
                    >
                      <option value="Fresher / 0 - 1 Year">Fresher / 0 - 1 Year</option>
                      <option value="1 - 2 Years">1 - 2 Years</option>
                      <option value="2 - 3 Years">2 - 3 Years</option>
                      <option value="3 - 5 Years">3 - 5 Years</option>
                      <option value="5+ Years (Lead)">5+ Years (Lead)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Resume / Portfolio Link
                    </label>
                    <input
                      type="url"
                      placeholder="Google Drive, LinkedIn, or GitHub"
                      value={modalForm.resumeUrl}
                      onChange={(e) => setModalForm({ ...modalForm, resumeUrl: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Brief Note / Cover Letter (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly about your key projects and why you'd like to join Aarnik Technology..."
                    value={modalForm.coverLetter}
                    onChange={(e) => setModalForm({ ...modalForm, coverLetter: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end space-x-2.5">
                  <button
                    type="button"
                    onClick={closeApplyModal}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applyLoading}
                    className="px-6 py-2.5 bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold rounded-lg shadow-sm transition-colors flex items-center space-x-2 disabled:opacity-50"
                  >
                    {applyLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <Send className="w-3.5 h-3.5 ml-1" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}

