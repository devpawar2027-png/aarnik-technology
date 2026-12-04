'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Building2,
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
  Layers,
  Sparkles,
  Camera,
  Server,
  Wifi,
  MessageSquare,
  Clock,
  Database,
} from 'lucide-react';
import type { InfrastructurePageData, FacilityItem, FacilityGalleryImage } from '@/lib/company-pages-types';
import { ALLOWED_IMAGE_ACCEPT, validateClientImageFile } from '@/lib/resolve-image';

interface AdminInfrastructureManagerProps {
  initialData: InfrastructurePageData;
}

export default function AdminInfrastructureManager({ initialData }: AdminInfrastructureManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'banner' | 'intro' | 'facilities' | 'gallery'>('facilities');
  const [form, setForm] = useState<InfrastructurePageData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Facility edit modal
  const [editingFacility, setEditingFacility] = useState<FacilityItem | null>(null);
  const [isFacilityModalOpen, setIsFacilityModalOpen] = useState(false);

  // Gallery edit modal
  const [editingGallery, setEditingGallery] = useState<FacilityGalleryImage | null>(null);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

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

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/admin/pages/infrastructure', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to update Infrastructure content.');
      }

      setSuccessMessage('Infrastructure content successfully updated & synchronized!');
      setTimeout(() => setSuccessMessage(null), 5000);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Facility handlers
  const handleSaveFacility = () => {
    if (!editingFacility) return;
    if (editingFacility.id) {
      setForm((prev) => ({
        ...prev,
        facilities: prev.facilities.map((f) => (f.id === editingFacility.id ? editingFacility : f)),
      }));
    } else {
      const newId = prevFacilityId();
      setForm((prev) => ({
        ...prev,
        facilities: [...prev.facilities, { ...editingFacility, id: newId }],
      }));
    }
    setIsFacilityModalOpen(false);
    setEditingFacility(null);
  };

  const prevFacilityId = () => {
    return form.facilities.length > 0 ? Math.max(...form.facilities.map((f) => f.id)) + 1 : 1;
  };

  const handleDeleteFacility = (id: number) => {
    if (confirm('Are you sure you want to delete this facility?')) {
      setForm((prev) => ({
        ...prev,
        facilities: prev.facilities.filter((f) => f.id !== id),
      }));
    }
  };

  // Gallery handlers
  const handleSaveGallery = () => {
    if (!editingGallery) return;
    if (editingGallery.id) {
      setForm((prev) => ({
        ...prev,
        gallery: prev.gallery.map((g) => (g.id === editingGallery.id ? editingGallery : g)),
      }));
    } else {
      const newId = form.gallery.length > 0 ? Math.max(...form.gallery.map((g) => g.id)) + 1 : 1;
      setForm((prev) => ({
        ...prev,
        gallery: [...prev.gallery, { ...editingGallery, id: newId }],
      }));
    }
    setIsGalleryModalOpen(false);
    setEditingGallery(null);
  };

  const handleDeleteGallery = (id: number) => {
    if (confirm('Remove this workplace image?')) {
      setForm((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }));
    }
  };

  return (
    <div className="space-y-6 pb-20 max-w-7xl mx-auto">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-1">
            <span>AARNIK ADMIN</span>
            <span>•</span>
            <span>COMPANY PAGES</span>
            <span>•</span>
            <span className="text-[#0B3D91] font-bold">INFRASTRUCTURE</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center">
            <Building2 className="w-6 h-6 mr-2 text-[#0B3D91]" />
            Infrastructure & Lab Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage high-performance engineering facilities, lab security, bandwidth redundancy, and workplace photos.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/infrastructure"
            target="_blank"
            className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold shadow-sm transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
            <span>View Live Page</span>
          </Link>

          <button
            type="button"
            onClick={() => handleSaveAll()}
            disabled={isSubmitting}
            className="inline-flex items-center px-5 py-2.5 rounded-xl bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
            ) : (
              <Save className="w-4 h-4 mr-1.5" />
            )}
            <span>Save All Changes</span>
          </button>
        </div>
      </div>

      {/* Notifications */}
      {successMessage && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm flex items-center shadow-sm">
          <CheckCircle2 className="w-5 h-5 mr-2 shrink-0 text-emerald-600" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm flex items-center shadow-sm">
          <AlertCircle className="w-5 h-5 mr-2 shrink-0 text-red-500" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200/80 shadow-sm flex flex-wrap gap-2">
        {[
          { id: 'facilities', label: 'Core Facilities (6)', icon: Server },
          { id: 'gallery', label: 'Workplace Gallery', icon: Camera },
          { id: 'intro', label: 'Intro & Highlights', icon: Sparkles },
          { id: 'banner', label: 'Banner & SEO', icon: Layers },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#0B3D91] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 mr-1.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Facilities */}
      {activeTab === 'facilities' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              6 Core Infrastructure Facilities
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingFacility({
                  id: 0,
                  title: '',
                  icon: 'Server',
                  description: '',
                  sequence: form.facilities.length + 1,
                  status: 'Active',
                });
                setIsFacilityModalOpen(true);
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1" />
              <span>Add Facility</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {form.facilities.map((fac) => (
              <div
                key={fac.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-black px-2.5 py-1 rounded-full bg-blue-50 text-[#0B3D91]">
                      Seq #{fac.sequence}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                        fac.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {fac.status}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">{fac.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{fac.description}</p>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-4 mt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingFacility({ ...fac });
                      setIsFacilityModalOpen(true);
                    }}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-slate-600 transition-colors"
                    title="Edit Facility"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteFacility(fac.id)}
                    className="p-2 rounded-lg bg-red-50 hover:bg-[#DC2626] hover:text-white text-red-600 transition-colors"
                    title="Delete Facility"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Gallery */}
      {activeTab === 'gallery' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              Workplace & Lab Gallery Images
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingGallery({
                  id: 0,
                  title: '',
                  imageUrl: '',
                  altText: '',
                  sequence: form.gallery.length + 1,
                });
                setIsGalleryModalOpen(true);
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1" />
              <span>Add Image</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {form.gallery.map((img) => (
              <div
                key={img.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full bg-slate-100">
                  {img.imageUrl ? (
                    <Image src={img.imageUrl} alt={img.title || 'Workplace'} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Camera className="w-8 h-8" />
                    </div>
                  )}
                </div>

                <div className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800 truncate">{img.title}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">#{img.sequence}</span>
                  </div>

                  <div className="flex items-center justify-end space-x-1.5 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingGallery({ ...img });
                        setIsGalleryModalOpen(true);
                      }}
                      className="p-1.5 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-slate-600 transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(img.id)}
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-[#DC2626] hover:text-white text-red-600 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Intro & Highlights */}
      {activeTab === 'intro' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Introductory Content & Key Highlights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Badge</label>
              <input
                type="text"
                value={form.intro.badge}
                onChange={(e) => setForm({ ...form, intro: { ...form.intro, badge: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Heading</label>
              <input
                type="text"
                value={form.intro.heading}
                onChange={(e) => setForm({ ...form, intro: { ...form.intro, heading: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
            <textarea
              rows={4}
              value={form.intro.description}
              onChange={(e) => setForm({ ...form, intro: { ...form.intro, description: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Key Highlights (1 per line)</label>
            <textarea
              rows={4}
              value={form.intro.highlights.join('\n')}
              onChange={(e) =>
                setForm({
                  ...form,
                  intro: {
                    ...form.intro,
                    highlights: e.target.value.split('\n').filter((h) => h.trim() !== ''),
                  },
                })
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>
      )}

      {/* Tab 4: Banner & SEO */}
      {activeTab === 'banner' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Banner Section & SEO Metadata
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Banner Title</label>
              <input
                type="text"
                value={form.banner.title}
                onChange={(e) => setForm({ ...form, banner: { ...form.banner, title: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Banner Subtitle</label>
              <input
                type="text"
                value={form.banner.subtitle}
                onChange={(e) => setForm({ ...form, banner: { ...form.banner, subtitle: e.target.value } })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Title</label>
            <input
              type="text"
              value={form.banner.metaTitle}
              onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaTitle: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={form.banner.metaDescription}
              onChange={(e) => setForm({ ...form, banner: { ...form.banner, metaDescription: e.target.value } })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
            />
          </div>
        </div>
      )}

      {/* Facility Modal */}
      {isFacilityModalOpen && editingFacility && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {editingFacility.id ? 'Edit Facility' : 'Add New Facility'}
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                value={editingFacility.title}
                onChange={(e) => setEditingFacility({ ...editingFacility, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
              <textarea
                rows={4}
                value={editingFacility.description}
                onChange={(e) => setEditingFacility({ ...editingFacility, description: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sequence</label>
                <input
                  type="number"
                  value={editingFacility.sequence}
                  onChange={(e) => setEditingFacility({ ...editingFacility, sequence: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Status</label>
                <select
                  value={editingFacility.status}
                  onChange={(e) => setEditingFacility({ ...editingFacility, status: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsFacilityModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveFacility}
                className="px-4 py-2 rounded-xl bg-[#0B3D91] text-white text-xs font-bold shadow-sm hover:bg-[#082965]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      {isGalleryModalOpen && editingGallery && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {editingGallery.id ? 'Edit Image' : 'Add Gallery Image'}
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Caption / Title</label>
              <input
                type="text"
                value={editingGallery.title}
                onChange={(e) => setEditingGallery({ ...editingGallery, title: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Image URL / Upload</label>
              <input
                type="text"
                value={editingGallery.imageUrl}
                onChange={(e) => setEditingGallery({ ...editingGallery, imageUrl: e.target.value })}
                placeholder="https://... or upload below"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs mb-2 focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
              <input
                type="file"
                accept={ALLOWED_IMAGE_ACCEPT}
                onChange={(e) => handleFileUpload(e, (url) => setEditingGallery({ ...editingGallery, imageUrl: url }))}
                className="text-xs text-slate-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sequence</label>
                <input
                  type="number"
                  value={editingGallery.sequence}
                  onChange={(e) => setEditingGallery({ ...editingGallery, sequence: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Alt Text</label>
                <input
                  type="text"
                  value={editingGallery.altText}
                  onChange={(e) => setEditingGallery({ ...editingGallery, altText: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsGalleryModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveGallery}
                className="px-4 py-2 rounded-xl bg-[#0B3D91] text-white text-xs font-bold shadow-sm hover:bg-[#082965]"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
