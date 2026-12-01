'use client';

import React, { useState } from 'react';
import {
  Save,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Plus,
  Trash2,
  Layers,
  Sparkles,
  BookOpen,
  Briefcase,
  Globe,
  Settings,
} from 'lucide-react';
import Link from 'next/link';

interface Props {
  initialData: any;
}

export default function AdminInternshipLandingManager({ initialData }: Props) {
  const [activeTab, setActiveTab] = useState<'banner' | 'intro' | 'why' | 'types' | 'models' | 'faqs'>('banner');
  const [data, setData] = useState(initialData);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/internships/landing-page', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const resData = await res.json();
      if (resData.success) {
        setMessage({ type: 'success', text: 'Internship Landing Page updated successfully!' });
      } else {
        setMessage({ type: 'error', text: resData.error || 'Failed to update' });
      }
    } catch (err: any) {
      setMessage({ type: 'error', text: err.message || 'Network error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-blue-50 text-blue-700">Landing Page Manager</span>
            <span className="text-xs text-gray-400">/internship-in-ahmedabad</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mt-1">Internship Landing Page Management</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Configure metadata, hero banners, 6 core benefits, training modes, highlights, and FAQ knowledge desk.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/internship-in-ahmedabad"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
          >
            <ExternalLink className="w-4 h-4 text-gray-500" />
            Live Preview
          </Link>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-all shadow hover:shadow-md disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving Changes...' : 'Save Settings'}
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl flex items-center gap-3 border ${
            message.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
          )}
          <span className="text-sm font-medium">{message.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-white rounded-t-xl px-4 pt-2 gap-2 overflow-x-auto">
        {[
          { id: 'banner', label: 'Banner & SEO', icon: Globe },
          { id: 'intro', label: 'Introduction', icon: Sparkles },
          { id: 'why', label: '6 Key Benefits', icon: Layers },
          { id: 'types', label: 'Program Types', icon: BookOpen },
          { id: 'models', label: 'Training Models', icon: Briefcase },
          { id: 'faqs', label: 'Landing FAQs', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 py-3 px-4 border-b-2 text-sm font-medium transition-colors whitespace-nowrap ${
                isActive
                  ? 'border-blue-600 text-blue-600 bg-blue-50/50 rounded-t-lg'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="bg-white rounded-b-xl shadow-sm border border-t-0 border-gray-100 p-6">
        {/* TAB 1: BANNER & SEO */}
        {activeTab === 'banner' && (
          <div className="space-y-6">
            <h3 className="text-base font-semibold text-gray-900 border-b pb-3">Hero Banner & Meta Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                  Banner Page Title
                </label>
                <input
                  type="text"
                  value={data.banner?.title || ''}
                  onChange={(e) =>
                    setData({ ...data, banner: { ...data.banner, title: e.target.value } })
                  }
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                  Banner Subtitle
                </label>
                <input
                  type="text"
                  value={data.banner?.subtitle || ''}
                  onChange={(e) =>
                    setData({ ...data, banner: { ...data.banner, subtitle: e.target.value } })
                  }
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="border-t pt-4">
              <h4 className="text-sm font-semibold text-gray-800 mb-3">SEO Meta Tags</h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={data.banner?.metaTitle || ''}
                    onChange={(e) =>
                      setData({ ...data, banner: { ...data.banner, metaTitle: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Meta Keywords
                  </label>
                  <input
                    type="text"
                    value={data.banner?.metaKeywords || ''}
                    onChange={(e) =>
                      setData({ ...data, banner: { ...data.banner, metaKeywords: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={data.banner?.metaDescription || ''}
                    onChange={(e) =>
                      setData({ ...data, banner: { ...data.banner, metaDescription: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: INTRO */}
        {activeTab === 'intro' && (
          <div className="space-y-6">
            <h3 className="text-base font-semibold text-gray-900 border-b pb-3">Introduction Section</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                  Intro Badge
                </label>
                <input
                  type="text"
                  value={data.intro?.badge || ''}
                  onChange={(e) =>
                    setData({ ...data, intro: { ...data.intro, badge: e.target.value } })
                  }
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                  Intro Subheading
                </label>
                <input
                  type="text"
                  value={data.intro?.subheading || ''}
                  onChange={(e) =>
                    setData({ ...data, intro: { ...data.intro, subheading: e.target.value } })
                  }
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Main Heading
              </label>
              <input
                type="text"
                value={data.intro?.heading || ''}
                onChange={(e) =>
                  setData({ ...data, intro: { ...data.intro, heading: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">
                Description Paragraph
              </label>
              <textarea
                rows={4}
                value={data.intro?.description || ''}
                onChange={(e) =>
                  setData({ ...data, intro: { ...data.intro, description: e.target.value } })
                }
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-2">
                Checkpoints (Bullet Points)
              </label>
              <div className="space-y-2">
                {(data.intro?.checkpoints || []).map((cp: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={cp}
                      onChange={(e) => {
                        const updated = [...(data.intro?.checkpoints || [])];
                        updated[idx] = e.target.value;
                        setData({ ...data, intro: { ...data.intro, checkpoints: updated } });
                      }}
                      className="flex-1 px-3.5 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = data.intro.checkpoints.filter((_: any, i: number) => i !== idx);
                        setData({ ...data, intro: { ...data.intro, checkpoints: updated } });
                      }}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...(data.intro?.checkpoints || []), 'New Checkpoint'];
                    setData({ ...data, intro: { ...data.intro, checkpoints: updated } });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Checkpoint
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: WHY CHOOSE US */}
        {activeTab === 'why' && (
          <div className="space-y-6">
            <h3 className="text-base font-semibold text-gray-900 border-b pb-3">
              Section 3: Why Choose Us (6 Benefit Cards)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(data.whyChooseUs || []).map((card: any, idx: number) => (
                <div key={card.id || idx} className="p-4 border rounded-xl bg-gray-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                      Card #{card.number || `0${idx + 1}`}
                    </span>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Card Title</label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => {
                        const updated = [...data.whyChooseUs];
                        updated[idx].title = e.target.value;
                        setData({ ...data, whyChooseUs: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={card.description}
                      onChange={(e) => {
                        const updated = [...data.whyChooseUs];
                        updated[idx].description = e.target.value;
                        setData({ ...data, whyChooseUs: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: PROGRAM TYPES */}
        {activeTab === 'types' && (
          <div className="space-y-6">
            <h3 className="text-base font-semibold text-gray-900 border-b pb-3">
              Section 5: Internship Program Types (6 Cards)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(data.internshipTypes || []).map((typeItem: any, idx: number) => (
                <div key={typeItem.id || idx} className="p-4 border rounded-xl bg-gray-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      {typeItem.badge || 'Program'}
                    </span>
                    <span className="text-xs text-gray-500">{typeItem.duration}</span>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Program Title</label>
                    <input
                      type="text"
                      value={typeItem.title}
                      onChange={(e) => {
                        const updated = [...data.internshipTypes];
                        updated[idx].title = e.target.value;
                        setData({ ...data, internshipTypes: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                    <textarea
                      rows={2}
                      value={typeItem.description}
                      onChange={(e) => {
                        const updated = [...data.internshipTypes];
                        updated[idx].description = e.target.value;
                        setData({ ...data, internshipTypes: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: TRAINING MODELS */}
        {activeTab === 'models' && (
          <div className="space-y-6">
            <h3 className="text-base font-semibold text-gray-900 border-b pb-3">
              Section 7: Internship Training Models (3 Cards)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(data.internshipModels || []).map((model: any, idx: number) => (
                <div key={model.id || idx} className="p-4 border rounded-xl bg-gray-50/50 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Model Name</label>
                    <input
                      type="text"
                      value={model.name}
                      onChange={(e) => {
                        const updated = [...data.internshipModels];
                        updated[idx].name = e.target.value;
                        setData({ ...data, internshipModels: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Subtitle</label>
                    <input
                      type="text"
                      value={model.subtitle}
                      onChange={(e) => {
                        const updated = [...data.internshipModels];
                        updated[idx].subtitle = e.target.value;
                        setData({ ...data, internshipModels: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                    <textarea
                      rows={3}
                      value={model.description}
                      onChange={(e) => {
                        const updated = [...data.internshipModels];
                        updated[idx].description = e.target.value;
                        setData({ ...data, internshipModels: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: FAQS */}
        {activeTab === 'faqs' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-semibold text-gray-900">
                Section 11: Landing Page FAQs ({data.faqs?.length || 0} Questions)
              </h3>
              <button
                type="button"
                onClick={() => {
                  const newId = (data.faqs?.length || 0) + 1;
                  const newFaq = {
                    id: newId,
                    question: 'New Internship Question?',
                    answer: 'Answer to the question goes here.',
                    sequence: newId * 10,
                    status: 'Active',
                  };
                  setData({ ...data, faqs: [...(data.faqs || []), newFaq] });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-lg text-xs font-semibold transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add FAQ
              </button>
            </div>

            <div className="space-y-3">
              {(data.faqs || []).map((faq: any, idx: number) => (
                <div key={faq.id || idx} className="p-4 border rounded-xl bg-gray-50/50 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-500">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = data.faqs.filter((_: any, i: number) => i !== idx);
                        setData({ ...data, faqs: updated });
                      }}
                      className="text-xs text-rose-600 hover:text-rose-700 font-medium"
                    >
                      Delete
                    </button>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={faq.question}
                      placeholder="Question..."
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx].question = e.target.value;
                        setData({ ...data, faqs: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      placeholder="Answer..."
                      onChange={(e) => {
                        const updated = [...data.faqs];
                        updated[idx].answer = e.target.value;
                        setData({ ...data, faqs: updated });
                      }}
                      className="w-full px-3 py-2 border rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Floating Save Button */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-all shadow hover:shadow-md disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving Changes...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
