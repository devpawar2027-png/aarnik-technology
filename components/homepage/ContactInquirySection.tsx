'use client';

import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ShieldCheck,
  Linkedin,
  Twitter,
  Facebook,
  Instagram
} from 'lucide-react';
import type { SiteSettingsData } from '@/lib/types';

interface ContactInquirySectionProps {
  settings?: SiteSettingsData;
}

export default function ContactInquirySection({ settings }: ContactInquirySectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validatePhone = (val: string) => {
    return /^[\d\s\+\-\(\)]{7,20}$/.test(val.trim());
  };

  const validateEmail = (val: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.name.trim()) {
      setError('Please provide your full name.');
      return;
    }

    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!formData.phone.trim() || !validatePhone(formData.phone)) {
      setError('Please provide a valid contact mobile number.');
      return;
    }

    if (!formData.message.trim()) {
      setError('Please enter your project requirements or message.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject.trim() || 'Website Inquiry',
          message: formData.message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    } catch (err: any) {
      setError(err.message || 'Something went wrong while submitting. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-white relative" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#EFF6FF] via-white to-slate-50 rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#0B3D91] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Let&apos;s Start a Conversation</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Ready to Discuss Your <span className="text-[#0B3D91]">Next Digital Project</span>?
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed">
                Connect with our technical architects for a confidential discovery call, project cost estimation, or architecture assessment.
              </p>

              {/* Direct Info Blocks */}
              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#0B3D91] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Call Directly</h4>
                    <a
                      href="tel:+919586248516"
                      className="text-sm font-bold text-slate-900 hover:text-[#EF4444] transition-colors"
                    >
                      {settings?.primaryPhone || "+91 95862 48516"}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-[#EF4444] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Official Email</h4>
                    <a
                      href="mailto:info@aarniktechnology.com"
                      className="text-sm font-bold text-slate-900 hover:text-[#EF4444] transition-colors"
                    >
                      {settings?.email || "info@aarniktechnology.com"}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Headquarters</h4>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      {settings?.address || "K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2 flex items-center space-x-3 text-slate-400">
                <span className="text-xs font-bold text-slate-700">Follow Us:</span>
                <a
                  href={settings?.linkedinUrl || "https://linkedin.com/company/aarnik-technology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={settings?.twitterUrl || "https://twitter.com/aarniktech"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={settings?.facebookUrl || "https://facebook.com/aarniktechnology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={settings?.instagramUrl || "https://instagram.com/aarniktechnology"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors shadow-xs"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Working Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-1">
                Send a Message or Project Brief
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Fill in the details below and our lead solutions architect will get back within 24 business hours.
              </p>

              {success && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start space-x-3 text-xs mb-5 animate-in fade-in">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Thank You! Your enquiry has been received.</div>
                    <div className="text-emerald-700 mt-0.5">
                      Our enterprise team is reviewing your requirements and will reach out shortly.
                    </div>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start space-x-3 text-xs mb-5 animate-in fade-in">
                  <AlertCircle className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
                  <div>{error}</div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Full Name <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Work Email <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Mobile Number <span className="text-[#EF4444]">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Web App / Flutter App Development"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Message / Project Scope <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your objectives, target timeline, or required technologies..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Project Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

