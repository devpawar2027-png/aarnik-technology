'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Handshake,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Plus,
  Trash2,
  Edit2,
  Layers,
  Sparkles,
  Check,
  Calendar,
  Clock,
  DollarSign,
  Users,
} from 'lucide-react';
import type { EngagementModelPageData, EngagementModelItem } from '@/lib/company-pages-types';

interface AdminEngagementModelManagerProps {
  initialData: EngagementModelPageData;
}

export default function AdminEngagementModelManager({ initialData }: AdminEngagementModelManagerProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'models' | 'intro' | 'banner'>('models');
  const [form, setForm] = useState<EngagementModelPageData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Model edit modal
  const [editingModel, setEditingModel] = useState<EngagementModelItem | null>(null);
  const [isModelModalOpen, setIsModelModalOpen] = useState(false);

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage(null);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/admin/pages/engagement-model', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to update Engagement Models.');
      }

      setSuccessMessage('Engagement Models successfully updated & synchronized!');
      setTimeout(() => setSuccessMessage(null), 5000);
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'Error occurred while saving changes.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveModel = () => {
    if (!editingModel) return;
    if (editingModel.id) {
      setForm((prev) => ({
        ...prev,
        models: prev.models.map((m) => (m.id === editingModel.id ? editingModel : m)),
      }));
    } else {
      const newId = form.models.length > 0 ? Math.max(...form.models.map((m) => m.id)) + 1 : 1;
      setForm((prev) => ({
        ...prev,
        models: [...prev.models, { ...editingModel, id: newId }],
      }));
    }
    setIsModelModalOpen(false);
    setEditingModel(null);
  };

  const handleDeleteModel = (id: number) => {
    if (confirm('Are you sure you want to delete this engagement model?')) {
      setForm((prev) => ({
        ...prev,
        models: prev.models.filter((m) => m.id !== id),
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
            <span className="text-[#0B3D91] font-bold">ENGAGEMENT MODEL</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center">
            <Handshake className="w-6 h-6 mr-2 text-[#0B3D91]" />
            Engagement Models Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Configure flexible collaboration models: Fixed Cost, Hourly, Project-Based, and Dedicated Staff Augmentation.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            href="/engagement-model"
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
          { id: 'models', label: 'Collaboration Models (4)', icon: Handshake },
          { id: 'intro', label: 'Intro & Badges', icon: Sparkles },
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

      {/* Tab 1: Models */}
      {activeTab === 'models' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              4 Distinct Client Engagement Models
            </h2>
            <button
              type="button"
              onClick={() => {
                setEditingModel({
                  id: 0,
                  modelNumber: `0${form.models.length + 1}`,
                  title: '',
                  tagline: '',
                  badge: 'Flexible',
                  colorScheme: 'blue',
                  description: '',
                  features: ['Transparent milestones', 'Daily reporting'],
                  bestFor: 'Startups & SMEs',
                  buttonText: 'Get Free Estimate',
                  buttonUrl: '/contact',
                  sequence: form.models.length + 1,
                  status: 'Active',
                });
                setIsModelModalOpen(true);
              }}
              className="inline-flex items-center px-3.5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#b91c1c] text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-1" />
              <span>Add Model</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {form.models.map((model) => (
              <div
                key={model.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-300">
                      {model.modelNumber}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#0B3D91]">
                      {model.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{model.title}</h3>
                  <p className="text-xs font-semibold text-[#DC2626]">{model.tagline}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{model.description}</p>

                  <div className="space-y-1 pt-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Features:</span>
                    <ul className="space-y-1">
                      {model.features.slice(0, 4).map((f, idx) => (
                        <li key={idx} className="text-xs text-slate-700 flex items-center">
                          <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-600 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 text-xs">
                    <span className="font-bold text-slate-600">Best For: </span>
                    <span className="text-slate-800 font-semibold">{model.bestFor}</span>
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-2 pt-4 mt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingModel({ ...model });
                      setIsModelModalOpen(true);
                    }}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-[#0B3D91] hover:text-white text-slate-600 transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteModel(model.id)}
                    className="p-2 rounded-lg bg-red-50 hover:bg-[#DC2626] hover:text-white text-red-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Intro */}
      {activeTab === 'intro' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
            Introductory Content & Subheadings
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
        </div>
      )}

      {/* Tab 3: Banner & SEO */}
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

      {/* Model Edit Modal */}
      {isModelModalOpen && editingModel && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-900">
              {editingModel.id ? `Edit Model ${editingModel.modelNumber}` : 'Add Engagement Model'}
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Number (e.g. 01, 02)</label>
                <input
                  type="text"
                  value={editingModel.modelNumber}
                  onChange={(e) => setEditingModel({ ...editingModel, modelNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Badge</label>
                <input
                  type="text"
                  value={editingModel.badge}
                  onChange={(e) => setEditingModel({ ...editingModel, badge: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                <input
                  type="text"
                  value={editingModel.title}
                  onChange={(e) => setEditingModel({ ...editingModel, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={editingModel.tagline}
                  onChange={(e) => setEditingModel({ ...editingModel, tagline: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Description</label>
              <textarea
                rows={3}
                value={editingModel.description}
                onChange={(e) => setEditingModel({ ...editingModel, description: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Features (1 per line)</label>
              <textarea
                rows={4}
                value={editingModel.features.join('\n')}
                onChange={(e) =>
                  setEditingModel({
                    ...editingModel,
                    features: e.target.value.split('\n').filter((f) => f.trim() !== ''),
                  })
                }
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Best For</label>
                <input
                  type="text"
                  value={editingModel.bestFor}
                  onChange={(e) => setEditingModel({ ...editingModel, bestFor: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Color Scheme</label>
                <select
                  value={editingModel.colorScheme}
                  onChange={(e) => setEditingModel({ ...editingModel, colorScheme: e.target.value as any })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                >
                  <option value="blue">Blue</option>
                  <option value="red">Red</option>
                  <option value="purple">Purple</option>
                  <option value="emerald">Emerald</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Button Text</label>
                <input
                  type="text"
                  value={editingModel.buttonText}
                  onChange={(e) => setEditingModel({ ...editingModel, buttonText: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Button URL</label>
                <input
                  type="text"
                  value={editingModel.buttonUrl}
                  onChange={(e) => setEditingModel({ ...editingModel, buttonUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#0B3D91]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsModelModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveModel}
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
