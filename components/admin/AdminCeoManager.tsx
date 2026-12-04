'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Layers,
  User,
  Zap,
  Code2,
  Video,
  PhoneCall,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  UploadCloud,
  RotateCcw,
  Sparkles,
  Play,
} from 'lucide-react';
import { parseYoutubeEmbedUrl } from '@/lib/ceo-types';
import type {
  CeoPageCompleteData,
  CeoStrengthItem,
  CeoTechnologyItem,
} from '@/lib/ceo-types';

interface AdminCeoManagerProps {
  initialData: CeoPageCompleteData;
}

export default function AdminCeoManager({ initialData }: AdminCeoManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<number>(1);
  const [form, setForm] = useState<CeoPageCompleteData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Strength modal / editor state
  const [editingStrength, setEditingStrength] = useState<CeoStrengthItem | null>(null);
  const [isStrengthModalOpen, setIsStrengthModalOpen] = useState(false);

  // File Upload Helper
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (val: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    if (!['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(ext) || (file.type && !file.type.startsWith('image/'))) {
      setErrorMessage('Only image files (png, jpg, jpeg, webp, gif, svg, ico, avif) are allowed.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('Image size must be 5 MB or less.');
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

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/admin/pages/ceo', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to update CEO Page content.');
      }

      setSuccessMessage('CEO Page content successfully updated and synchronized with the live website!');
      setTimeout(() => setSuccessMessage(null), 5000);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Strength Operations
  const handleOpenAddStrength = () => {
    const nextId =
      form.strengths && form.strengths.length > 0
        ? Math.max(...form.strengths.map((s) => s.id)) + 1
        : 1;

    setEditingStrength({
      id: nextId,
      title: '',
      image: '/images/ceo/strength-team-building.svg',
      altText: '',
      description: '',
      sequence: form.strengths.length + 1,
      status: 'Active',
    });
    setIsStrengthModalOpen(true);
  };

  const handleOpenEditStrength = (item: CeoStrengthItem) => {
    setEditingStrength({ ...item });
    setIsStrengthModalOpen(true);
  };

  const handleSaveStrengthModal = () => {
    if (!editingStrength || !editingStrength.title.trim()) {
      alert('Please provide a title for the strength.');
      return;
    }

    const exists = form.strengths.some((s) => s.id === editingStrength.id);
    let updatedStrengths: CeoStrengthItem[];

    if (exists) {
      updatedStrengths = form.strengths.map((s) =>
        s.id === editingStrength.id ? editingStrength : s
      );
    } else {
      updatedStrengths = [...form.strengths, editingStrength];
    }

    setForm({ ...form, strengths: updatedStrengths });
    setIsStrengthModalOpen(false);
    setEditingStrength(null);
  };

  const handleDeleteStrength = (id: number) => {
    if (!confirm('Are you sure you want to delete this strength?')) return;
    const updated = form.strengths.filter((s) => s.id !== id);
    setForm({ ...form, strengths: updated });
  };

  const handleToggleStrengthStatus = (id: number) => {
    const updated = form.strengths.map((s) =>
      s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : ('Active' as any) } : s
    );
    setForm({ ...form, strengths: updated });
  };

  // Paragraph helper for detailed bio
  const handleAddParagraph = () => {
    const current = form.about.paragraphs || [];
    setForm({
      ...form,
      about: { ...form.about, paragraphs: [...current, ''] },
    });
  };

  const handleParagraphChange = (index: number, val: string) => {
    const current = [...(form.about.paragraphs || [])];
    current[index] = val;
    setForm({
      ...form,
      about: { ...form.about, paragraphs: current },
    });
  };

  const handleRemoveParagraph = (index: number) => {
    const current = form.about.paragraphs.filter((_, i) => i !== index);
    setForm({
      ...form,
      about: { ...form.about, paragraphs: current },
    });
  };

  const tabs = [
    { id: 1, label: 'Banner & SEO', icon: Layers },
    { id: 2, label: 'About CEO & Leadership', icon: User },
    { id: 3, label: 'Key Strengths', icon: Zap },
    { id: 4, label: 'Technological Expertise', icon: Code2 },
    { id: 5, label: 'Message From CEO (Video)', icon: Video },
    { id: 6, label: 'Contact CTA & Settings', icon: PhoneCall },
  ];

  return (
    <div className="w-full pb-16">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <span>CEO Page Management</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-[#0B3D91] font-semibold">
              Live Dynamic CMS
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Recreate, customize, and publish executive leadership content, key strengths, video, and technology expertise.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/company/ceo"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-gray-50 border border-gray-300 text-xs font-semibold text-gray-700 shadow-2xs transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0B3D91]" />
            <span>View Live Page</span>
          </Link>

          <button
            type="button"
            onClick={() => handleSaveAll()}
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-bold shadow-sm transition-all disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2.5 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span className="font-medium">{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2.5 animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span className="font-medium">{errorMessage}</span>
        </div>
      )}

      {/* Tabs Navigation */}
      <div className="bg-white border border-gray-200 rounded-xl mb-6 shadow-xs overflow-x-auto">
        <div className="flex border-b border-gray-200 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#0088cc] text-[#0088cc] bg-blue-50/40'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#0088cc]' : 'text-gray-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Container */}
        <div className="p-6">
          {/* ========================================================= */}
          {/* TAB 1: BANNER & SEO                                       */}
          {/* ========================================================= */}
          {activeTab === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Page Heading *
                  </label>
                  <input
                    type="text"
                    value={form.banner.title}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        banner: { ...form.banner, title: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.banner.subtitle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        banner: { ...form.banner, subtitle: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Breadcrumb Home Label
                  </label>
                  <input
                    type="text"
                    value={form.banner.breadcrumbHome}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        banner: { ...form.banner, breadcrumbHome: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Breadcrumb Current Label
                  </label>
                  <input
                    type="text"
                    value={form.banner.breadcrumbCurrent}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        banner: { ...form.banner, breadcrumbCurrent: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>
              </div>

              {/* Banner Graphic Upload */}
              <div className="border border-dashed border-gray-300 rounded-xl p-5 bg-gray-50/50">
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                  Banner Background Graphic
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {form.banner.bannerImage ? (
                    <div className="relative w-full sm:w-60 h-24 rounded-lg overflow-hidden border border-gray-300 bg-slate-900">
                      <Image
                        src={form.banner.bannerImage}
                        alt="CEO Banner"
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full sm:w-60 h-24 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                      No Banner Uploaded
                    </div>
                  )}

                  <div className="flex-1">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileUpload(e, (val) =>
                          setForm({
                            ...form,
                            banner: { ...form.banner, bannerImage: val },
                          })
                        )
                      }
                      className="text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-[#0088cc] hover:file:bg-blue-100"
                    />
                    <p className="text-[11px] text-gray-400 mt-1.5">
                      Recommended: 1920 × 400 SVG or WebP graphic.
                    </p>
                  </div>
                </div>
              </div>

              {/* Meta & SEO */}
              <div className="border-t border-gray-200 pt-5 space-y-4">
                <h3 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#0088cc]" />
                  <span>Meta &amp; SEO Configuration</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Meta Title
                    </label>
                    <input
                      type="text"
                      value={form.banner.metaTitle}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          banner: { ...form.banner, metaTitle: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Meta Author
                    </label>
                    <input
                      type="text"
                      value={form.banner.metaAuthor}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          banner: { ...form.banner, metaAuthor: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Meta Keywords
                    </label>
                    <input
                      type="text"
                      value={form.banner.metaKeywords}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          banner: { ...form.banner, metaKeywords: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                      Meta Description
                    </label>
                    <textarea
                      rows={3}
                      value={form.banner.metaDescription}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          banner: { ...form.banner, metaDescription: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 2: ABOUT CEO & LEADERSHIP                             */}
          {/* ========================================================= */}
          {activeTab === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    CEO Name *
                  </label>
                  <input
                    type="text"
                    value={form.about.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        about: { ...form.about, name: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    value={form.about.designation}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        about: { ...form.about, designation: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Section Heading *
                  </label>
                  <input
                    type="text"
                    value={form.about.heading}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        about: { ...form.about, heading: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>
              </div>

              {/* CEO Profile Image */}
              <div className="border border-dashed border-gray-300 rounded-xl p-5 bg-gray-50/50">
                <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                  CEO Profile Photograph
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-5">
                  {form.about.profileImage ? (
                    <div className="relative w-32 h-40 rounded-xl overflow-hidden border border-gray-300 shadow-xs bg-slate-50">
                      <Image
                        src={form.about.profileImage}
                        alt="CEO Profile"
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-40 rounded-xl border border-dashed border-gray-300 flex items-center justify-center text-xs text-gray-400">
                      No Photo
                    </div>
                  )}

                  <div className="flex-1 space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileUpload(e, (val) =>
                          setForm({
                            ...form,
                            about: { ...form.about, profileImage: val },
                          })
                        )
                      }
                      className="text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-[#0088cc] hover:file:bg-blue-100"
                    />
                    <input
                      type="text"
                      placeholder="Image Alt Text"
                      value={form.about.altText}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: { ...form.about, altText: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 bg-white text-gray-800"
                    />
                  </div>
                </div>
              </div>

              {/* Verified Metrics */}
              <div className="border border-gray-200 rounded-xl p-5 bg-white space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase">
                  Verified Executive Metrics &amp; Achievements
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">
                      Years Experience
                    </label>
                    <input
                      type="number"
                      value={form.about.yearsExperience}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            yearsExperience: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">
                      Projects Delivered
                    </label>
                    <input
                      type="number"
                      value={form.about.projectsCount}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            projectsCount: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">
                      Students Mentored
                    </label>
                    <input
                      type="number"
                      value={form.about.studentsCount}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            studentsCount: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">
                      Expert Talks
                    </label>
                    <input
                      type="number"
                      value={form.about.talksCount}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            talksCount: Number(e.target.value),
                          },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Biography Paragraphs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 uppercase">
                    CEO Biography Paragraphs
                  </label>
                  <button
                    type="button"
                    onClick={handleAddParagraph}
                    className="inline-flex items-center gap-1 text-xs text-[#0088cc] font-semibold hover:underline"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Paragraph</span>
                  </button>
                </div>

                {form.about.paragraphs.map((para, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="w-6 text-xs text-gray-400 font-bold pt-2 text-right">
                      {idx + 1}.
                    </span>
                    <textarea
                      rows={3}
                      value={para}
                      onChange={(e) => handleParagraphChange(idx, e.target.value)}
                      className="flex-1 text-xs border border-gray-300 rounded p-2.5 bg-white text-gray-800 focus:outline-none focus:border-[#0088cc]"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveParagraph(idx)}
                      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors pt-2"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Know More Button Settings */}
              <div className="border border-gray-200 rounded-xl p-5 bg-blue-50/30 space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase">
                  Section 3: Know More Button
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">
                      Button Label
                    </label>
                    <input
                      type="text"
                      value={form.about.knowMoreLabel}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: { ...form.about, knowMoreLabel: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">
                      Destination URL
                    </label>
                    <input
                      type="url"
                      value={form.about.knowMoreUrl}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: { ...form.about, knowMoreUrl: e.target.value },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-600 mb-1">
                      Open Target
                    </label>
                    <select
                      value={form.about.knowMoreTarget}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          about: {
                            ...form.about,
                            knowMoreTarget: e.target.value as '_blank' | '_self',
                          },
                        })
                      }
                      className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 bg-white"
                    >
                      <option value="_blank">New Tab (_blank)</option>
                      <option value="_self">Same Tab (_self)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 3: KEY STRENGTHS                                      */}
          {/* ========================================================= */}
          {activeTab === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    My Key Strengths ({form.strengths.length})
                  </h3>
                  <p className="text-xs text-gray-500">
                    Manage core competencies displayed on the public CEO page.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddStrength}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-bold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Strength</span>
                </button>
              </div>

              {/* Strengths Table */}
              <div className="border border-gray-200 rounded-xl overflow-hidden shadow-2xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-semibold select-none">
                      <th className="py-2.5 px-3 border-r border-gray-200 w-12 text-center">#</th>
                      <th className="py-2.5 px-3 border-r border-gray-200 w-20 text-center">Image</th>
                      <th className="py-2.5 px-3 border-r border-gray-200">Strength Title</th>
                      <th className="py-2.5 px-3 border-r border-gray-200 w-24 text-center">Sequence</th>
                      <th className="py-2.5 px-3 border-r border-gray-200 w-24 text-center">Status</th>
                      <th className="py-2.5 px-3 w-28 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 text-gray-800">
                    {form.strengths.map((strength, idx) => (
                      <tr key={strength.id} className="hover:bg-gray-50/80 transition-colors">
                        <td className="py-2.5 px-3 border-r border-gray-200 text-center text-gray-500">
                          {idx + 1}
                        </td>
                        <td className="py-2 px-3 border-r border-gray-200 text-center">
                          <div className="relative w-12 h-10 rounded border border-gray-200 overflow-hidden mx-auto bg-slate-50">
                            {strength.image ? (
                              <Image
                                src={strength.image}
                                alt={strength.title}
                                fill
                                className="object-contain p-1"
                              />
                            ) : (
                              <Zap className="w-4 h-4 text-gray-300 mx-auto mt-2" />
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 border-r border-gray-200 font-semibold text-gray-900">
                          <div>{strength.title}</div>
                          <div className="text-[11px] text-gray-500 font-normal line-clamp-1 mt-0.5">
                            {strength.description}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 border-r border-gray-200 text-center font-bold text-gray-700">
                          {strength.sequence}
                        </td>
                        <td className="py-2.5 px-3 border-r border-gray-200 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              strength.status === 'Active'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {strength.status}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditStrength(strength)}
                              className="p-1.5 rounded bg-blue-50 text-[#0088cc] hover:bg-blue-100 transition-colors"
                              title="Edit Strength"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleStrengthStatus(strength.id)}
                              className={`p-1.5 rounded transition-colors ${
                                strength.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                  : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                              }`}
                              title="Toggle Visibility"
                            >
                              {strength.status === 'Active' ? (
                                <Eye className="w-3.5 h-3.5" />
                              ) : (
                                <EyeOff className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteStrength(strength.id)}
                              className="p-1.5 rounded bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                              title="Delete Strength"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Modal for Add / Edit Strength */}
              {isStrengthModalOpen && editingStrength && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-4 border border-gray-200 animate-in zoom-in-95">
                    <h3 className="text-base font-bold text-gray-900 border-b border-gray-200 pb-3">
                      {form.strengths.some((s) => s.id === editingStrength.id)
                        ? 'Edit Key Strength'
                        : 'Add New Strength'}
                    </h3>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Strength Title *
                      </label>
                      <input
                        type="text"
                        value={editingStrength.title}
                        onChange={(e) =>
                          setEditingStrength({ ...editingStrength, title: e.target.value })
                        }
                        className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                        placeholder="e.g. Team Building, Web Development"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Description
                      </label>
                      <textarea
                        rows={3}
                        value={editingStrength.description}
                        onChange={(e) =>
                          setEditingStrength({ ...editingStrength, description: e.target.value })
                        }
                        className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                        placeholder="Detailed explanation of this competency..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                          Sequence
                        </label>
                        <input
                          type="number"
                          value={editingStrength.sequence}
                          onChange={(e) =>
                            setEditingStrength({
                              ...editingStrength,
                              sequence: Number(e.target.value),
                            })
                          }
                          className="w-full text-xs border border-gray-300 rounded px-3 py-1.5"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                          Status
                        </label>
                        <select
                          value={editingStrength.status}
                          onChange={(e) =>
                            setEditingStrength({
                              ...editingStrength,
                              status: e.target.value as 'Active' | 'Inactive',
                            })
                          }
                          className="w-full text-xs border border-gray-300 rounded px-3 py-1.5 bg-white"
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                        Strength Card Image (SVG / PNG)
                      </label>
                      <div className="flex items-center gap-3">
                        {editingStrength.image && (
                          <div className="relative w-16 h-12 rounded border border-gray-300 overflow-hidden bg-slate-50 shrink-0">
                            <Image
                              src={editingStrength.image}
                              alt="Strength Preview"
                              fill
                              className="object-contain p-1"
                            />
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleFileUpload(e, (val) =>
                              setEditingStrength({ ...editingStrength, image: val })
                            )
                          }
                          className="text-xs text-gray-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:bg-gray-100"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={() => setIsStrengthModalOpen(false)}
                        className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveStrengthModal}
                        className="px-4 py-2 rounded-lg bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs font-bold shadow-xs"
                      >
                        Save Strength
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 4: TECHNOLOGICAL EXPERTISE                            */}
          {/* ========================================================= */}
          {activeTab === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Section 5: Working Technological Expertise
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  The reference displays the 7 core stacks: Python, PHP, Laravel, Node.js, Express.js, React.js, and Flutter.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {form.technologies.map((tech, idx) => (
                  <div
                    key={tech.id}
                    className="p-4 rounded-xl border border-gray-200 bg-white hover:border-[#0088cc] shadow-2xs transition-all flex flex-col justify-between"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-gray-200 p-1 bg-slate-50 shrink-0">
                        <Image
                          src={tech.logoUrl}
                          alt={tech.name}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-gray-900">{tech.name}</div>
                        <div className="text-[11px] text-gray-500">{tech.category}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                      <span className="text-gray-500 font-semibold">Seq: {tech.sequence}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = form.technologies.map((t) =>
                            t.id === tech.id
                              ? { ...t, status: t.status === 'Active' ? 'Inactive' : ('Active' as any) }
                              : t
                          );
                          setForm({ ...form, technologies: updated });
                        }}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          tech.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {tech.status}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 5: MESSAGE FROM CEO (VIDEO)                           */}
          {/* ========================================================= */}
          {activeTab === 5 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Section 6: Message From CEO (Embedded Video)
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Embed and preview the authorized leadership address. Supports YouTube watch links, short-links, and embed URLs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Section Heading
                  </label>
                  <input
                    type="text"
                    value={form.messageVideo.heading}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        messageVideo: { ...form.messageVideo, heading: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Section Subtitle
                  </label>
                  <input
                    type="text"
                    value={form.messageVideo.subtitle}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        messageVideo: { ...form.messageVideo, subtitle: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    YouTube Video URL *
                  </label>
                  <input
                    type="url"
                    value={form.messageVideo.videoUrl}
                    onChange={(e) => {
                      const newUrl = e.target.value;
                      const parsed = parseYoutubeEmbedUrl(newUrl);
                      setForm({
                        ...form,
                        messageVideo: {
                          ...form.messageVideo,
                          videoUrl: newUrl,
                          embedUrl: parsed,
                        },
                      });
                    }}
                    placeholder="https://youtu.be/jf4-3x7ybNc or https://www.youtube.com/watch?v=..."
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                  <p className="text-[11px] text-gray-500 mt-1">
                    Auto-parsed embed URL: <code className="text-[#0088cc]">{form.messageVideo.embedUrl}</code>
                  </p>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Video Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.messageVideo.description}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        messageVideo: { ...form.messageVideo, description: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                </div>
              </div>

              {/* Video Live Preview Player */}
              <div className="border border-gray-200 rounded-2xl p-5 bg-slate-900 text-white">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Real-Time Video Player Preview</span>
                  </span>
                  <span className="text-xs text-gray-400">16:9 Aspect Ratio</span>
                </div>

                <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-slate-700 bg-black">
                  <iframe
                    src={form.messageVideo.embedUrl}
                    title={form.messageVideo.videoTitle || 'Message From CEO'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 6: CONTACT CTA & GLOBAL SETTINGS                      */}
          {/* ========================================================= */}
          {activeTab === 6 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Section 7: Contact Us &amp; Mail Us CTA
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Synchronized live with the central Project Settings module.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Contact Us Heading
                  </label>
                  <input
                    type="text"
                    value={form.contactCta.contactHeading}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        contactCta: { ...form.contactCta, contactHeading: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">
                    Mail Us Heading
                  </label>
                  <input
                    type="text"
                    value={form.contactCta.mailHeading}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        contactCta: { ...form.contactCta, mailHeading: e.target.value },
                      })
                    }
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white"
                  />
                </div>
              </div>

              {/* Dynamic Values Live Box */}
              <div className="border border-blue-200 rounded-xl p-5 bg-blue-50/50 space-y-3">
                <h4 className="text-xs font-bold text-[#0B3D91] uppercase flex items-center justify-between">
                  <span>Current Live Project Values</span>
                  <Link
                    href="/admin/settings/project"
                    className="text-xs text-[#0088cc] hover:underline inline-flex items-center gap-1 font-semibold normal-case"
                  >
                    <span>Edit in Settings &rarr;</span>
                  </Link>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
                  <div className="p-3 rounded-lg bg-white border border-blue-100">
                    <span className="text-[11px] text-slate-500 block">Primary Contact Number</span>
                    <strong className="text-slate-900 text-sm">
                      {form.projectSettings?.contactNumber || '+91 95862 48516'}
                    </strong>
                  </div>

                  <div className="p-3 rounded-lg bg-white border border-blue-100">
                    <span className="text-[11px] text-slate-500 block">Primary Corporate Email</span>
                    <strong className="text-slate-900 text-sm">
                      {form.projectSettings?.mailId || 'info@aarniktechnology.com'}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
