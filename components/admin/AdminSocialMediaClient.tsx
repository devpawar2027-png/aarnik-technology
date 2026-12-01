'use client';

import React, { useState } from 'react';
import type { SocialMediaSettingsData } from '@/lib/management-types';
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Send,
  MessageCircle,
  Share2,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';

interface Props {
  initialSettings: SocialMediaSettingsData;
}

export default function AdminSocialMediaClient({ initialSettings }: Props) {
  const [formData, setFormData] = useState<SocialMediaSettingsData>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleUrlChange = (network: keyof SocialMediaSettingsData, url: string) => {
    setFormData((prev) => ({
      ...prev,
      [network]: { ...(prev[network] as any), url },
    }));
  };

  const handleToggle = (network: keyof SocialMediaSettingsData) => {
    setFormData((prev) => ({
      ...prev,
      [network]: { ...(prev[network] as any), enabled: !(prev[network] as any).enabled },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/admin/settings/social-media', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: 'Social media links updated successfully!', type: 'success' });
        setFormData(data.data);
      } else {
        setMessage({ text: data.error || 'Failed to update social media links', type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: err.message || 'Network error occurred', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Edit Social Media</h1>
          <p className="text-xs text-rose-500 mt-1 font-medium">
            If you want to display social media on website then just click on checkbox
          </p>
        </div>
      </div>

      {message && (
        <div
          className={`p-3 rounded-lg flex items-center text-xs font-semibold ${
            message.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
        >
          {message.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mr-2 flex-shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 mr-2 flex-shrink-0 text-rose-600" />
          )}
          {message.text}
        </div>
      )}

      {/* 2-Column Form Exactly Matching Screenshot 2 */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-4">
          {/* Left Column: Facebook, Instagram, LinkedIn, Pinterest, Skype */}
          <div className="space-y-4">
            {/* Facebook */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
                <Facebook className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.facebook?.url || ''}
                onChange={(e) => handleUrlChange('facebook', e.target.value)}
                placeholder="https://www.facebook.com/AarnikTechnology/"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.facebook?.enabled ?? true}
                onChange={() => handleToggle('facebook')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Instagram */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0">
                <Instagram className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.instagram?.url || ''}
                onChange={(e) => handleUrlChange('instagram', e.target.value)}
                placeholder="https://www.instagram.com/aarniktechnology/"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.instagram?.enabled ?? true}
                onChange={() => handleToggle('instagram')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* LinkedIn */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-[#0A66C2] text-white flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.linkedin?.url || ''}
                onChange={(e) => handleUrlChange('linkedin', e.target.value)}
                placeholder="https://www.linkedin.com/company/aarniktechnology/"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.linkedin?.enabled ?? true}
                onChange={() => handleToggle('linkedin')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Pinterest */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-rose-600 text-white flex items-center justify-center flex-shrink-0">
                <Share2 className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.pinterest?.url || ''}
                onChange={(e) => handleUrlChange('pinterest', e.target.value)}
                placeholder="Pinterest Link"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.pinterest?.enabled ?? false}
                onChange={() => handleToggle('pinterest')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Skype */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-[#00AFF0] text-white flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.skype?.url || ''}
                onChange={(e) => handleUrlChange('skype', e.target.value)}
                placeholder="Skype Link / Username"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.skype?.enabled ?? false}
                onChange={() => handleToggle('skype')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Right Column: Twitter (X), YouTube, Google Plus, WhatsApp, Telegram */}
          <div className="space-y-4">
            {/* Twitter / X */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-sky-500 text-white flex items-center justify-center flex-shrink-0">
                <Twitter className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.twitter?.url || ''}
                onChange={(e) => handleUrlChange('twitter', e.target.value)}
                placeholder="https://twitter.com/AarnikTech"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.twitter?.enabled ?? true}
                onChange={() => handleToggle('twitter')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* YouTube */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-red-600 text-white flex items-center justify-center flex-shrink-0">
                <Youtube className="w-4 h-4 fill-current" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.youtube?.url || ''}
                onChange={(e) => handleUrlChange('youtube', e.target.value)}
                placeholder="https://www.youtube.com/@aarniktechnology"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.youtube?.enabled ?? true}
                onChange={() => handleToggle('youtube')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Google Plus / Threads */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-blue-500 text-white flex items-center justify-center flex-shrink-0 text-xs font-bold">
                G+
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.googlePlus?.url || ''}
                onChange={(e) => handleUrlChange('googlePlus', e.target.value)}
                placeholder="Google Plus / Threads Link"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.googlePlus?.enabled ?? false}
                onChange={() => handleToggle('googlePlus')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* WhatsApp */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-emerald-500 text-white flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.whatsapp?.url || ''}
                onChange={(e) => handleUrlChange('whatsapp', e.target.value)}
                placeholder="https://api.whatsapp.com/send?phone=919586248516"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.whatsapp?.enabled ?? true}
                onChange={() => handleToggle('whatsapp')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>

            {/* Telegram */}
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded bg-[#229ED9] text-white flex items-center justify-center flex-shrink-0">
                <Send className="w-4 h-4" />
              </div>
              <span className="text-xs font-semibold text-slate-700 w-12 flex-shrink-0">Link</span>
              <input
                type="text"
                value={formData.telegram?.url || ''}
                onChange={(e) => handleUrlChange('telegram', e.target.value)}
                placeholder="Telegram Link"
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="checkbox"
                checked={formData.telegram?.enabled ?? false}
                onChange={() => handleToggle('telegram')}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Update Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-sm transition-colors flex items-center disabled:opacity-50"
          >
            {saving ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                Updating...
              </>
            ) : (
              'Update'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
