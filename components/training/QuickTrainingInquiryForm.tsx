'use client';

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles } from 'lucide-react';
import { TrainingCourseData } from '@/lib/training-data';

interface QuickTrainingInquiryFormProps {
  courses: TrainingCourseData[];
  selectedCourseTitle?: string;
  selectedTrainingMode?: string;
}

export default function QuickTrainingInquiryForm({
  courses,
  selectedCourseTitle,
  selectedTrainingMode,
}: QuickTrainingInquiryFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    course: selectedCourseTitle || '',
    preferredMode: selectedTrainingMode || 'Classroom',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Update selected course if passed from outside
  useEffect(() => {
    if (selectedCourseTitle) {
      setFormData((prev) => ({ ...prev, course: selectedCourseTitle }));
    }
  }, [selectedCourseTitle]);

  useEffect(() => {
    if (selectedTrainingMode) {
      setFormData((prev) => ({ ...prev, preferredMode: selectedTrainingMode }));
    }
  }, [selectedTrainingMode]);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Full Name is required (at least 2 letters).';
    }

    const cleanPhone = formData.phone.trim().replace(/\s+/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        errs.email = 'Please provide a valid email address.';
      }
    }

    if (!formData.city.trim()) {
      errs.city = 'City / Location is required.';
    }

    if (!formData.course.trim()) {
      errs.course = 'Please select a course or technology.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/training/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setSubmitError(data.error || 'Failed to submit inquiry. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setSubmitSuccess(true);
      setFormData({
        fullName: '',
        phone: '',
        email: '',
        city: '',
        course: '',
        preferredMode: 'Classroom',
        message: '',
      });
      setErrors({});
    } catch (err: any) {
      setSubmitError('A network error occurred. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="inquiry" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
          {/* Form Header Banner */}
          <div className="bg-[#0B1528] text-white p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-bold uppercase tracking-wider mb-2.5 border border-white/15">
              <Sparkles className="w-3.5 h-3.5 text-[#E31C25]" />
              <span>DIRECT ADMISSIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Quick Course Inquiry
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-lg mx-auto font-normal leading-relaxed">
              Tell us which technology you want to learn. Our training team will contact you with relevant course curriculum, upcoming batch schedules, and fee structures.
            </p>
          </div>

          {/* Form Body */}
          <div className="p-8 sm:p-10">
            {submitSuccess && (
              <div className="mb-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm">Inquiry Successfully Submitted!</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Thank you for reaching out to Aarnik Technology. Our dedicated training advisor will call you within one business day with complete syllabus and batch details.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="mt-3 text-xs font-bold text-emerald-800 underline cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            )}

            {submitError && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 flex items-center space-x-2.5 text-xs">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* 1. Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Parth Shah"
                    className={`w-full px-4 py-2.5 rounded-lg border text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all ${
                      errors.fullName ? 'border-red-500 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* 2. Mobile Number */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. +91 98250 12345"
                    className={`w-full px-4 py-2.5 rounded-lg border text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all ${
                      errors.phone ? 'border-red-500 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* 3. Email Address */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. parth@example.com"
                    className={`w-full px-4 py-2.5 rounded-lg border text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all ${
                      errors.email ? 'border-red-500 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{errors.email}</p>
                  )}
                </div>

                {/* 4. City */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    City / Location <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Ahmedabad, Surat, Rajkot"
                    className={`w-full px-4 py-2.5 rounded-lg border text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all ${
                      errors.city ? 'border-red-500 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{errors.city}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* 5. Course / Technology Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Course / Technology <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className={`w-full px-4 py-2.5 rounded-lg border text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all ${
                      errors.course ? 'border-red-500 bg-red-50/30' : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <option value="">-- Select Course --</option>
                    {courses.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.title}
                      </option>
                    ))}
                    <option value="Custom Training Program">Other / Custom Technology</option>
                  </select>
                  {errors.course && (
                    <p className="text-[11px] text-red-600 font-medium mt-1">{errors.course}</p>
                  )}
                </div>

                {/* 6. Preferred Training Mode */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Preferred Mode <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <select
                    value={formData.preferredMode}
                    onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all"
                  >
                    <option value="Classroom">Classroom Training (Navrangpura Lab)</option>
                    <option value="Online">Live Online Training</option>
                    <option value="Hybrid">Hybrid (Classroom + Online)</option>
                    <option value="One-to-One Corporate">1-on-1 Dedicated Corporate Training</option>
                    <option value="Corporate Group">Corporate Group Training</option>
                  </select>
                </div>
              </div>

              {/* 7. Message */}
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Message / Special Requirements <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your educational background, preferred timings, or specific learning goals..."
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50/50 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] transition-all resize-y"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#E31C25] hover:bg-[#c9141c] text-white font-bold text-sm sm:text-base shadow-lg shadow-red-900/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:pointer-events-none cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-[11px] text-slate-400 leading-normal">
                We respect your privacy. Your information is securely stored and used only for training counseling by Aarnik Technology.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

