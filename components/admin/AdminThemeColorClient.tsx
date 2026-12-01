'use client';

import React, { useState } from 'react';
import type { ThemeColorData } from '@/lib/management-types';
import { CheckCircle2, AlertCircle, RefreshCw, Palette } from 'lucide-react';

interface Props {
  initialTheme: ThemeColorData;
}

export default function AdminThemeColorClient({ initialTheme }: Props) {
  const [theme, setTheme] = useState<ThemeColorData>(initialTheme);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const handleColorChange = (field: keyof ThemeColorData, val: string) => {
    setTheme((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch('/api/admin/settings/theme-color', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(theme),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ text: 'Theme color palette updated successfully!', type: 'success' });
        setTheme(data.data);
      } else {
        setMessage({ text: data.error || 'Failed to update theme color', type: 'error' });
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
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Theme Color</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure administrative navigation palette, active menu colors, and brand accents.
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

      {/* Form Matching Screenshot 7 */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Sidebar BG */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Sidebar BG <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.sidebarBg}
                onChange={(e) => handleColorChange('sidebarBg', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.sidebarBg}
                onChange={(e) => handleColorChange('sidebarBg', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Sidebar Font Menu */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Sidebar Font Menu <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.sidebarFontMenu}
                onChange={(e) => handleColorChange('sidebarFontMenu', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.sidebarFontMenu}
                onChange={(e) => handleColorChange('sidebarFontMenu', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Active Menu BG */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Active Menu BG <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.activeMenuBg}
                onChange={(e) => handleColorChange('activeMenuBg', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.activeMenuBg}
                onChange={(e) => handleColorChange('activeMenuBg', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Active Menu Font */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Active Menu Font <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.activeMenuFont}
                onChange={(e) => handleColorChange('activeMenuFont', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.activeMenuFont}
                onChange={(e) => handleColorChange('activeMenuFont', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Active Submenu BG */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Active Submenu BG <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.activeSubmenuBg}
                onChange={(e) => handleColorChange('activeSubmenuBg', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.activeSubmenuBg}
                onChange={(e) => handleColorChange('activeSubmenuBg', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Active Submenu Font */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              Active Submenu Font <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={theme.activeSubmenuFont}
                onChange={(e) => handleColorChange('activeSubmenuFont', e.target.value)}
                className="w-9 h-8 rounded border border-slate-300 p-0.5 cursor-pointer"
              />
              <input
                type="text"
                value={theme.activeSubmenuFont}
                onChange={(e) => handleColorChange('activeSubmenuFont', e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-300 rounded text-xs font-mono uppercase focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Checkbox: Is Default Theme? */}
        <div className="pt-2">
          <label className="inline-flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={theme.isDefault}
              onChange={(e) => setTheme((prev) => ({ ...prev, isDefault: e.target.checked }))}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <span className="text-xs font-medium text-slate-700">Is Default Theme?</span>
          </label>
        </div>

        {/* Update Button */}
        <div className="pt-2">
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
