'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
  Eye,
  Layers,
  Sparkles,
  Info,
  BookOpen,
  Award,
  Compass,
  Rocket,
  Globe2,
  Settings,
  ChevronRight,
  ExternalLink,
  UploadCloud,
  Plus,
  Trash2
} from 'lucide-react';
import { validateClientImageFile } from '@/lib/resolve-image';
import type { AboutPageCompleteData } from '@/lib/about-types';

interface AdminAboutFormClientProps {
  initialSection: AboutPageCompleteData | any;
}

export default function AdminAboutFormClient({ initialSection }: AdminAboutFormClientProps) {
  const router = useRouter();

  // Active Tab: 1 to 9
  const [activeTab, setActiveTab] = useState<number>(1);

  // Form State
  const [form, setForm] = useState<AboutPageCompleteData>({
    id: initialSection.id || 1,
    banner: {
      title: initialSection.banner?.title || 'About Us',
      subtitle: initialSection.banner?.subtitle || 'Architecting High-Performance Digital Solutions with Engineering Craftsmanship & Integrity.',
      breadcrumbHome: initialSection.banner?.breadcrumbHome || 'Home',
      breadcrumbCurrent: initialSection.banner?.breadcrumbCurrent || 'About Us',
      bannerImage: initialSection.banner?.bannerImage || '/images/about/about-banner.svg',
      metaAuthor: initialSection.banner?.metaAuthor || 'Aarnik Technology',
      metaTitle: initialSection.banner?.metaTitle || 'About Us - Aarnik Technology | Leading Software Engineering Company',
      metaKeywords: initialSection.banner?.metaKeywords || 'about aarnik technology, it company ahmedabad, software engineering',
      metaDescription: initialSection.banner?.metaDescription || 'Learn about Aarnik Technology, our engineering values, company profile, and leadership.',
    },
    introduction: {
      badge: initialSection.introduction?.badge || 'Who We Are',
      heading: initialSection.introduction?.heading || 'Innovative IT Helping Service All Over the World',
      description: initialSection.introduction?.description || '',
      yearsExperience: initialSection.introduction?.yearsExperience || 8,
      experienceBadgeTitle: initialSection.introduction?.experienceBadgeTitle || 'Years in Industry',
      experienceBadgeLocation: initialSection.introduction?.experienceBadgeLocation || 'Ahmedabad, Gujarat',
      image: initialSection.introduction?.image || '/images/about/about-intro-illustration.svg',
      checkpoints: initialSection.introduction?.checkpoints || [
        'Full-cycle digital delivery: from ideation, UX prototyping, to cloud-native microservices.',
        'Battle-tested modern tech stacks: Next.js 15, MySQL, Flutter, Node.js, and AWS architecture.',
        'Transparent agile collaboration with dedicated sprint managers and guaranteed SLAs.',
      ],
    },
    profile: {
      label: initialSection.profile?.label || 'Company Profile',
      heading: initialSection.profile?.heading || 'We Are Committed to Delivering Measurable Digital Value & Lasting Technical Excellence',
      contentHtml: initialSection.profile?.contentHtml || '',
      paragraphs: initialSection.profile?.paragraphs || [
        'Founded in Ahmedabad, Gujarat, Aarnik Technology holds a reputed standing among modern software engineering firms. Our team delivers original, scalable, and high-concurrency digital solutions tailored to international and domestic enterprise requirements.',
        'We specialize in full-stack web platforms, cross-platform mobile apps (Flutter, iOS, Android), AI/ML workflows, and enterprise ERP systems. Every project we engineer adheres to strict coding guidelines, continuous integration, and proactive maintenance retainers.',
        'Our team is driven by client success, measurable return on investment, and technical craftsmanship, helping forward-looking businesses conquer complex market opportunities.',
      ],
    },
    counters: initialSection.counters || [],
    ctaButtons: {
      portfolioButton: {
        text: initialSection.ctaButtons?.portfolioButton?.text || 'Explore Portfolio',
        link: initialSection.ctaButtons?.portfolioButton?.link || '/portfolio',
      },
      quoteButton: {
        text: initialSection.ctaButtons?.quoteButton?.text || 'Request a Quote',
        link: initialSection.ctaButtons?.quoteButton?.link || '/contact',
      },
      contactCta: {
        heading: initialSection.ctaButtons?.contactCta?.heading || 'Have a Project in Mind? Let’s Build Something Great Together.',
        subtitle: initialSection.ctaButtons?.contactCta?.subtitle || 'Schedule a discovery session with our senior solution architects for an initial technical blueprint and timeline estimate.',
        buttonText: initialSection.ctaButtons?.contactCta?.buttonText || 'Get in Touch',
        buttonLink: initialSection.ctaButtons?.contactCta?.buttonLink || '/contact',
      },
    },
    whatWeDo: {
      label: initialSection.whatWeDo?.label || 'What We Do',
      heading: initialSection.whatWeDo?.heading || 'Comprehensive Web & Mobile Application Development Solutions',
      subtitle: initialSection.whatWeDo?.subtitle || 'From responsive corporate web portals to native mobile apps and enterprise APIs, we cover your complete digital lifecycle.',
      image: initialSection.whatWeDo?.image || '/images/about/what-we-do-illustration.svg',
      services: initialSection.whatWeDo?.services || [],
    },
    whyChooseUs: {
      label: initialSection.whyChooseUs?.label || 'Why Choose Us',
      heading: initialSection.whyChooseUs?.heading || 'We Achieved People’s Trust by Our Great Service & Engineering Precision',
      subtitle: initialSection.whyChooseUs?.subtitle || 'Our clients stay with us because we combine deep technical capability with unwavering professional reliability.',
      items: initialSection.whyChooseUs?.items || [],
    },
    principles: {
      label: initialSection.principles?.label || 'Our Foundation',
      heading: initialSection.principles?.heading || 'Our Guiding Principles & Organizational Values',
      subtitle: initialSection.principles?.subtitle || 'The core tenets that steer our engineering standards, company culture, and customer relationships.',
      vision: initialSection.principles?.vision || {
        number: '01',
        heading: 'Our Vision',
        badge: 'Future-Focused',
        description: 'Our group has always been delivering the most revolutionary, cost-effective, and well-timed solutions...',
        image: '/images/about/vision-illustration.svg',
      },
      mission: initialSection.principles?.mission || {
        number: '02',
        heading: 'Our Mission',
        badge: 'Purpose-Driven',
        description: 'Our roadmap starts with our mission, which is enduring...',
        image: '/images/about/mission-illustration.svg',
      },
      values: initialSection.principles?.values || {
        number: '03',
        heading: 'Our Values',
        badge: 'Integrity & Trust',
        description: 'Our values serve as a compass for our actions...',
        image: '/images/about/values-illustration.svg',
      },
    },
    developmentProcess: {
      label: initialSection.developmentProcess?.label || 'Working Methodology',
      heading: initialSection.developmentProcess?.heading || 'Our 4-Stage Development Process',
      subtitle: initialSection.developmentProcess?.subtitle || 'A structured, transparent methodology engineered for engineering quality, predictability, and velocity.',
      steps: initialSection.developmentProcess?.steps || [],
    },
    industryServe: {
      label: initialSection.industryServe?.label || 'Industry Serve',
      heading: initialSection.industryServe?.heading || 'Tailored Digital Solutions Across Diverse Global Sectors',
      subtitle: initialSection.industryServe?.subtitle || 'Deep domain expertise powering transformative digital workflows across specialized vertical industries.',
      image: initialSection.industryServe?.image || '/images/about/industry-serve-illustration.svg',
      industries: initialSection.industryServe?.industries || [],
    },
    technologies: initialSection.technologies || [],
    projectSettings: initialSection.projectSettings || {},
    status: initialSection.status || 'Active',
    updatedAt: initialSection.updatedAt || new Date().toISOString(),
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // File Upload Helper (converts to base64 for backend saving; strictly image-only <= 5 MB)
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const check = validateClientImageFile(file);
    if (!check.valid) {
      setErrorMessage(check.error || 'Only image files up to 5 MB are allowed.');
      e.target.value = '';
      return;
    }

    setErrorMessage(null);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setter(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/admin/pages/about/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to update About Page content.');
      }

      setSuccessMessage('About Page content successfully updated and synchronized with the live website!');
      setTimeout(() => setSuccessMessage(null), 5000);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 1, label: 'Banner & SEO', icon: Layers },
    { id: 2, label: 'Company Intro', icon: Info },
    { id: 3, label: 'Company Profile', icon: BookOpen },
    { id: 4, label: 'What We Do', icon: Sparkles },
    { id: 5, label: 'Why Choose Us', icon: Award },
    { id: 6, label: 'Guiding Principles', icon: Compass },
    { id: 7, label: 'Development Process', icon: Rocket },
    { id: 8, label: 'Industry Serve', icon: Globe2 },
    { id: 9, label: 'CTAs & Global Modules', icon: Settings },
  ];

  return (
    <div className="w-full pb-20 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/pages/about"
            className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors shadow-2xs"
            title="Back to About Manager"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
              <span>Edit About Us Page</span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-[#0B3D91]">
                Dynamic CMS
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Recreated to exact Akash Technolabs standards with live database synchronization.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/about"
            target="_blank"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-blue-600" />
            <span>View Live Page</span>
            <ExternalLink className="w-3 h-3 text-slate-400 ml-0.5" />
          </Link>

          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            <span>{isSubmitting ? 'Saving...' : 'Save All Changes'}</span>
          </button>
        </div>
      </div>

      {/* Alert Messages */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center space-x-2 shadow-2xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-semibold flex items-center space-x-2 shadow-2xs">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Tabs Navigation Bar */}
      <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-2xs overflow-x-auto flex items-center gap-1.5 scrollbar-thin">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0B3D91] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Tabbed Content Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* TAB 1: BANNER & SEO */}
        {activeTab === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 1 — Banner & SEO Settings</h2>
              <p className="text-xs text-slate-500">Configure page title, hero banner image, breadcrumbs, and search engine metadata.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Banner Title *</label>
                <input
                  type="text"
                  value={form.banner.title}
                  onChange={(e) => setForm({ ...form, banner: { ...form.banner, title: e.target.value } })}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subtitle / Tagline</label>
                <input
                  type="text"
                  value={form.banner.subtitle}
                  onChange={(e) => setForm({ ...form, banner: { ...form.banner, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Banner Image URL / Upload</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={form.banner.bannerImage}
                    onChange={(e) => setForm({ ...form, banner: { ...form.banner, bannerImage: e.target.value } })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    placeholder="/images/about/about-banner.svg"
                  />
                  <label className="cursor-pointer px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold flex items-center space-x-1 shrink-0">
                    <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setForm({ ...form, banner: { ...form.banner, bannerImage: url } }))}
                    />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Meta Title</label>
                <input
                  type="text"
                  value={form.banner.metaTitle}
                  onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaTitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Meta Author</label>
                <input
                  type="text"
                  value={form.banner.metaAuthor}
                  onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaAuthor: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description</label>
                <textarea
                  rows={2}
                  value={form.banner.metaDescription}
                  onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaDescription: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMPANY INTRODUCTION */}
        {activeTab === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 2 — Company Introduction</h2>
              <p className="text-xs text-slate-500">Manage company introduction image, experience float badge, headline, and highlights.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Badge Label</label>
                <input
                  type="text"
                  value={form.introduction.badge}
                  onChange={(e) => setForm({ ...form, introduction: { ...form.introduction, badge: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Years of Experience</label>
                <input
                  type="number"
                  value={form.introduction.yearsExperience}
                  onChange={(e) => setForm({ ...form, introduction: { ...form.introduction, yearsExperience: Number(e.target.value) } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Main Heading *</label>
                <input
                  type="text"
                  value={form.introduction.heading}
                  onChange={(e) => setForm({ ...form, introduction: { ...form.introduction, heading: e.target.value } })}
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Introduction Image URL / Upload</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={form.introduction.image}
                    onChange={(e) => setForm({ ...form, introduction: { ...form.introduction, image: e.target.value } })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                  <label className="cursor-pointer px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold flex items-center space-x-1 shrink-0">
                    <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setForm({ ...form, introduction: { ...form.introduction, image: url } }))}
                    />
                  </label>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Introduction Story / Paragraph</label>
                <textarea
                  rows={4}
                  value={form.introduction.description}
                  onChange={(e) => setForm({ ...form, introduction: { ...form.introduction, description: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-xs font-bold text-slate-700">Delivery Checklist Highlights (3 Key Points)</label>
                {form.introduction.checkpoints.map((pt, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-full bg-blue-50 text-[#0B3D91] flex items-center justify-center text-xs font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <input
                      type="text"
                      value={pt}
                      onChange={(e) => {
                        const next = [...form.introduction.checkpoints];
                        next[idx] = e.target.value;
                        setForm({ ...form, introduction: { ...form.introduction, checkpoints: next } });
                      }}
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: COMPANY PROFILE */}
        {activeTab === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 3 — Company Profile</h2>
              <p className="text-xs text-slate-500">Corporate story, heritage, and in-depth business information with multi-paragraph support.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Label</label>
                <input
                  type="text"
                  value={form.profile.label}
                  onChange={(e) => setForm({ ...form, profile: { ...form.profile, label: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Profile Heading</label>
                <input
                  type="text"
                  value={form.profile.heading}
                  onChange={(e) => setForm({ ...form, profile: { ...form.profile, heading: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">Company Narrative Paragraphs</label>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, profile: { ...form.profile, paragraphs: [...form.profile.paragraphs, ''] } })}
                    className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Paragraph</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {form.profile.paragraphs.map((p, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="mt-2 text-xs font-bold text-slate-400">P{idx + 1}</span>
                      <textarea
                        rows={3}
                        value={p}
                        onChange={(e) => {
                          const next = [...form.profile.paragraphs];
                          next[idx] = e.target.value;
                          setForm({ ...form, profile: { ...form.profile, paragraphs: next } });
                        }}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                      />
                      {form.profile.paragraphs.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = form.profile.paragraphs.filter((_, i) => i !== idx);
                            setForm({ ...form, profile: { ...form.profile, paragraphs: next } });
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: WHAT WE DO */}
        {activeTab === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 6 — What We Do</h2>
              <p className="text-xs text-slate-500">Manage the 6 development areas and the What We Do illustration graphic.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Heading</label>
                <input
                  type="text"
                  value={form.whatWeDo.heading}
                  onChange={(e) => setForm({ ...form, whatWeDo: { ...form.whatWeDo, heading: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Illustration Image URL / Upload</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={form.whatWeDo.image}
                    onChange={(e) => setForm({ ...form, whatWeDo: { ...form.whatWeDo, image: e.target.value } })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                  <label className="cursor-pointer px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold flex items-center space-x-1 shrink-0">
                    <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setForm({ ...form, whatWeDo: { ...form.whatWeDo, image: url } }))}
                    />
                  </label>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={form.whatWeDo.subtitle}
                  onChange={(e) => setForm({ ...form, whatWeDo: { ...form.whatWeDo, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">6 Development Areas</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {form.whatWeDo.services.map((svc, idx) => (
                  <div key={svc.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0B3D91]">#{idx + 1} {svc.title}</span>
                      <input
                        type="text"
                        placeholder="Icon name"
                        value={svc.icon}
                        onChange={(e) => {
                          const next = [...form.whatWeDo.services];
                          next[idx].icon = e.target.value;
                          setForm({ ...form, whatWeDo: { ...form.whatWeDo, services: next } });
                        }}
                        className="w-24 px-2 py-1 text-[11px] border border-slate-200 rounded bg-white text-right font-mono"
                      />
                    </div>
                    <input
                      type="text"
                      value={svc.title}
                      onChange={(e) => {
                        const next = [...form.whatWeDo.services];
                        next[idx].title = e.target.value;
                        setForm({ ...form, whatWeDo: { ...form.whatWeDo, services: next } });
                      }}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs font-bold text-slate-800 bg-white"
                    />
                    <textarea
                      rows={2}
                      value={svc.shortDescription}
                      onChange={(e) => {
                        const next = [...form.whatWeDo.services];
                        next[idx].shortDescription = e.target.value;
                        setForm({ ...form, whatWeDo: { ...form.whatWeDo, services: next } });
                      }}
                      className="w-full px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-600 bg-white"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: WHY CHOOSE US */}
        {activeTab === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 7 — Why Choose Us</h2>
              <p className="text-xs text-slate-500">Manage the 7 numbered benefits conforming to the Akash Technolabs reference.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Heading</label>
                <input
                  type="text"
                  value={form.whyChooseUs.heading}
                  onChange={(e) => setForm({ ...form, whyChooseUs: { ...form.whyChooseUs, heading: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={form.whyChooseUs.subtitle}
                  onChange={(e) => setForm({ ...form, whyChooseUs: { ...form.whyChooseUs, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {form.whyChooseUs.items.map((item, idx) => (
                <div key={item.id || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col md:flex-row gap-3 items-start md:items-center">
                  <span className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-blue-700 flex items-center justify-center font-extrabold text-sm shrink-0 shadow-2xs">
                    {item.number}
                  </span>
                  <div className="flex-1 space-y-2 w-full">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...form.whyChooseUs.items];
                        next[idx].title = e.target.value;
                        setForm({ ...form, whyChooseUs: { ...form.whyChooseUs, items: next } });
                      }}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-800 bg-white"
                    />
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => {
                        const next = [...form.whyChooseUs.items];
                        next[idx].description = e.target.value;
                        setForm({ ...form, whyChooseUs: { ...form.whyChooseUs, items: next } });
                      }}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-600 bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: GUIDING PRINCIPLES (VISION, MISSION, VALUES) */}
        {activeTab === 6 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 8 — Our Principles (Vision, Mission, Values)</h2>
              <p className="text-xs text-slate-500">Edit the three principle cards with original approved organization content and illustrations.</p>
            </div>

            {/* Vision */}
            <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#0B3D91] uppercase tracking-wider">Card 01 — Our Vision</span>
                <input
                  type="text"
                  placeholder="Badge"
                  value={form.principles.vision.badge}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, vision: { ...form.principles.vision, badge: e.target.value } } })}
                  className="px-2.5 py-1 text-xs border border-blue-200 rounded bg-white text-right font-bold text-blue-700"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.principles.vision.heading}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, vision: { ...form.principles.vision, heading: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold bg-white"
                />
                <input
                  type="text"
                  value={form.principles.vision.image}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, vision: { ...form.principles.vision, image: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  placeholder="Image URL"
                />
              </div>
              <textarea
                rows={3}
                value={form.principles.vision.description}
                onChange={(e) => setForm({ ...form, principles: { ...form.principles, vision: { ...form.principles.vision, description: e.target.value } } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-700 bg-white"
              />
            </div>

            {/* Mission */}
            <div className="p-5 rounded-2xl border border-rose-100 bg-rose-50/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#DC2626] uppercase tracking-wider">Card 02 — Our Mission</span>
                <input
                  type="text"
                  placeholder="Badge"
                  value={form.principles.mission.badge}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, mission: { ...form.principles.mission, badge: e.target.value } } })}
                  className="px-2.5 py-1 text-xs border border-rose-200 rounded bg-white text-right font-bold text-rose-700"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.principles.mission.heading}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, mission: { ...form.principles.mission, heading: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold bg-white"
                />
                <input
                  type="text"
                  value={form.principles.mission.image}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, mission: { ...form.principles.mission, image: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  placeholder="Image URL"
                />
              </div>
              <textarea
                rows={3}
                value={form.principles.mission.description}
                onChange={(e) => setForm({ ...form, principles: { ...form.principles, mission: { ...form.principles.mission, description: e.target.value } } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-700 bg-white"
              />
            </div>

            {/* Values */}
            <div className="p-5 rounded-2xl border border-emerald-100 bg-emerald-50/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#059669] uppercase tracking-wider">Card 03 — Our Values</span>
                <input
                  type="text"
                  placeholder="Badge"
                  value={form.principles.values.badge}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, values: { ...form.principles.values, badge: e.target.value } } })}
                  className="px-2.5 py-1 text-xs border border-emerald-200 rounded bg-white text-right font-bold text-emerald-700"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={form.principles.values.heading}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, values: { ...form.principles.values, heading: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold bg-white"
                />
                <input
                  type="text"
                  value={form.principles.values.image}
                  onChange={(e) => setForm({ ...form, principles: { ...form.principles, values: { ...form.principles.values, image: e.target.value } } })}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  placeholder="Image URL"
                />
              </div>
              <textarea
                rows={3}
                value={form.principles.values.description}
                onChange={(e) => setForm({ ...form, principles: { ...form.principles, values: { ...form.principles.values, description: e.target.value } } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-700 bg-white"
              />
            </div>
          </div>
        )}

        {/* TAB 7: DEVELOPMENT PROCESS */}
        {activeTab === 7 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 9 — Development Process (4 Stages)</h2>
              <p className="text-xs text-slate-500">Configure the 01 Discover, 02 Design, 03 Develop, 04 Deploy methodology.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Process Heading</label>
                <input
                  type="text"
                  value={form.developmentProcess.heading}
                  onChange={(e) => setForm({ ...form, developmentProcess: { ...form.developmentProcess, heading: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Process Subtitle</label>
                <input
                  type="text"
                  value={form.developmentProcess.subtitle}
                  onChange={(e) => setForm({ ...form, developmentProcess: { ...form.developmentProcess, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {form.developmentProcess.steps.map((st, idx) => (
                <div key={st.step || idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-black text-blue-700">Stage {st.step}</span>
                    <input
                      type="text"
                      placeholder="Icon identifier"
                      value={st.icon}
                      onChange={(e) => {
                        const next = [...form.developmentProcess.steps];
                        next[idx].icon = e.target.value;
                        setForm({ ...form, developmentProcess: { ...form.developmentProcess, steps: next } });
                      }}
                      className="w-28 px-2 py-1 text-[11px] border border-slate-200 rounded bg-white text-right font-mono"
                    />
                  </div>
                  <input
                    type="text"
                    value={st.title}
                    onChange={(e) => {
                      const next = [...form.developmentProcess.steps];
                      next[idx].title = e.target.value;
                      setForm({ ...form, developmentProcess: { ...form.developmentProcess, steps: next } });
                    }}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-bold text-slate-800 bg-white"
                  />
                  <textarea
                    rows={3}
                    value={st.description}
                    onChange={(e) => {
                      const next = [...form.developmentProcess.steps];
                      next[idx].description = e.target.value;
                      setForm({ ...form, developmentProcess: { ...form.developmentProcess, steps: next } });
                    }}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs text-slate-600 bg-white"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: INDUSTRY SERVE */}
        {activeTab === 8 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 10 — Industry Serve</h2>
              <p className="text-xs text-slate-500">Manage specialized industry sectors and full-width vector showcase graphic.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Heading</label>
                <input
                  type="text"
                  value={form.industryServe.heading}
                  onChange={(e) => setForm({ ...form, industryServe: { ...form.industryServe, heading: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Illustration Image URL / Upload</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={form.industryServe.image}
                    onChange={(e) => setForm({ ...form, industryServe: { ...form.industryServe, image: e.target.value } })}
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                  <label className="cursor-pointer px-3 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 rounded-lg text-xs font-bold flex items-center space-x-1 shrink-0">
                    <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileUpload(e, (url) => setForm({ ...form, industryServe: { ...form.industryServe, image: url } }))}
                    />
                  </label>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={form.industryServe.subtitle}
                  onChange={(e) => setForm({ ...form, industryServe: { ...form.industryServe, subtitle: e.target.value } })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-slate-700">Supported Industry Categories</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {form.industryServe.industries.map((ind, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={ind}
                    onChange={(e) => {
                      const next = [...form.industryServe.industries];
                      next[idx] = e.target.value;
                      setForm({ ...form, industryServe: { ...form.industryServe, industries: next } });
                    }}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white text-slate-800"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 9: CTAs & GLOBAL MODULES */}
        {activeTab === 9 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-base font-extrabold text-slate-800">Section 5 & 12 — Call-to-Actions & Global Integration</h2>
              <p className="text-xs text-slate-500">Configure CTA buttons and inspect dynamically linked settings from global modules.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Portfolio & Quote CTA Buttons */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">CTA Buttons (Section 5)</h3>
                
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Portfolio Button Text & URL</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={form.ctaButtons.portfolioButton.text}
                      onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, portfolioButton: { ...form.ctaButtons.portfolioButton, text: e.target.value } } })}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                      placeholder="Button Text"
                    />
                    <input
                      type="text"
                      value={form.ctaButtons.portfolioButton.link}
                      onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, portfolioButton: { ...form.ctaButtons.portfolioButton, link: e.target.value } } })}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                      placeholder="/portfolio"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">Quote Button Text & URL</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={form.ctaButtons.quoteButton.text}
                      onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, quoteButton: { ...form.ctaButtons.quoteButton, text: e.target.value } } })}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                      placeholder="Button Text"
                    />
                    <input
                      type="text"
                      value={form.ctaButtons.quoteButton.link}
                      onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, quoteButton: { ...form.ctaButtons.quoteButton, link: e.target.value } } })}
                      className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                      placeholder="/contact"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Call-To-Action (Section 12) */}
              <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Contact CTA Banner (Section 12)</h3>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Banner Heading</label>
                  <input
                    type="text"
                    value={form.ctaButtons.contactCta.heading}
                    onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, contactCta: { ...form.ctaButtons.contactCta, heading: e.target.value } } })}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Banner Subtitle</label>
                  <input
                    type="text"
                    value={form.ctaButtons.contactCta.subtitle}
                    onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, contactCta: { ...form.ctaButtons.contactCta, subtitle: e.target.value } } })}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={form.ctaButtons.contactCta.buttonText}
                    onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, contactCta: { ...form.ctaButtons.contactCta, buttonText: e.target.value } } })}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                    placeholder="Button Text"
                  />
                  <input
                    type="text"
                    value={form.ctaButtons.contactCta.buttonLink}
                    onChange={(e) => setForm({ ...form, ctaButtons: { ...form.ctaButtons, contactCta: { ...form.ctaButtons.contactCta, buttonLink: e.target.value } } })}
                    className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs bg-white"
                    placeholder="/contact"
                  />
                </div>
              </div>
            </div>

            {/* Global Settings Links Box */}
            <div className="p-5 rounded-2xl border border-blue-100 bg-blue-50/40 space-y-3">
              <h3 className="text-xs font-extrabold text-[#0B3D91] uppercase tracking-wider flex items-center gap-1.5">
                <Settings className="w-3.5 h-3.5 text-blue-600" />
                <span>Integrated Global Settings Modules</span>
              </h3>
              <p className="text-xs text-slate-600">
                To prevent duplicate data entry, Contact numbers, Email addresses, Animated Counters, and Technologies are pulled dynamically from their dedicated admin modules:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <Link
                  href="/admin/settings/project"
                  className="p-3 rounded-xl border border-blue-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700">Project Details</div>
                    <div className="text-[10px] text-slate-400">Phone, Email, Address, GST</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/admin/settings/counter"
                  className="p-3 rounded-xl border border-blue-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700">Counters Module</div>
                    <div className="text-[10px] text-slate-400">Happy Clients, Experience, Projects</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/admin/technologies"
                  className="p-3 rounded-xl border border-blue-200 bg-white hover:border-blue-400 hover:shadow-xs transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800 group-hover:text-blue-700">Technologies</div>
                    <div className="text-[10px] text-slate-400">Python, PHP, React, Flutter</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Save Bar */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-700">Page Status:</span>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as any })}
              className="px-2.5 py-1 border border-slate-300 rounded text-xs font-bold bg-white text-slate-700 focus:outline-none"
            >
              <option value="Active">Active (Published)</option>
              <option value="Inactive">Inactive (Draft)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center space-x-1.5 px-6 py-2.5 rounded-lg bg-[#007bff] hover:bg-[#0069d9] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>{isSubmitting ? 'Saving Changes...' : 'Save All Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
