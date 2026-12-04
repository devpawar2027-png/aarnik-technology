'use client';

import React, { useState, useRef, useEffect } from 'react';
import type { ProjectSettingsData } from '@/lib/management-types';
import {
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Image as ImageIcon,
  FileText,
  X,
  ExternalLink,
  Eye,
} from 'lucide-react';

interface Props {
  initialSettings: ProjectSettingsData;
}

interface PreviewState {
  isOpen: boolean;
  title: string;
  url: string;
  isPdf: boolean;
  dimensions?: string;
  source: 'existing' | 'new';
  filename?: string;
}

export default function AdminProjectSettingsClient({ initialSettings }: Props) {
  const [formData, setFormData] = useState<ProjectSettingsData>(initialSettings);
  const [selectedFiles, setSelectedFiles] = useState<{
    favicon?: File | null;
    headerLogo?: File | null;
    footerLogo?: File | null;
    loader?: File | null;
    brochureDownload?: File | null;
  }>({});

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // File input refs so we can reset or inspect them
  const faviconInputRef = useRef<HTMLInputElement>(null);
  const headerLogoInputRef = useRef<HTMLInputElement>(null);
  const footerLogoInputRef = useRef<HTMLInputElement>(null);
  const loaderInputRef = useRef<HTMLInputElement>(null);
  const brochureInputRef = useRef<HTMLInputElement>(null);

  // Modal preview state
  const [previewModal, setPreviewModal] = useState<PreviewState | null>(null);
  const activeBlobUrlRef = useRef<string | null>(null);

  // Handle ESC key to close preview modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewModal?.isOpen) {
        closePreview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewModal]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (field: 'favicon' | 'headerLogo' | 'footerLogo' | 'loader' | 'brochureDownload', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files.length > 0 ? e.target.files[0] : null;
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ text: 'File size must be 5 MB or less.', type: 'error' });
        e.target.value = '';
        return;
      }
      if (field !== 'brochureDownload') {
        const ext = (file.name.split('.').pop() || '').toLowerCase();
        const isValidImg = ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(ext);
        if (!isValidImg || (file.type && !file.type.startsWith('image/') && ext !== 'ico')) {
          setMessage({ text: 'Only image files (png, jpg, jpeg, webp, gif, svg, ico, avif) are allowed.', type: 'error' });
          e.target.value = '';
          return;
        }
      }
      setMessage(null);
    }
    setSelectedFiles((prev) => ({ ...prev, [field]: file }));
  };

  const openPreview = (
    field: 'favicon' | 'headerLogo' | 'footerLogo' | 'loader' | 'brochureDownload',
    title: string,
    dimensions: string,
    isPdf = false
  ) => {
    const newFile = selectedFiles[field];
    let previewUrl = '';
    let source: 'existing' | 'new' = 'existing';
    let filename = '';

    if (newFile) {
      if (activeBlobUrlRef.current) {
        URL.revokeObjectURL(activeBlobUrlRef.current);
      }
      previewUrl = URL.createObjectURL(newFile);
      activeBlobUrlRef.current = previewUrl;
      source = 'new';
      filename = newFile.name;
    } else {
      previewUrl = formData[field] || '';
      source = 'existing';
      filename = previewUrl.split('/').pop() || '';
    }

    setPreviewModal({
      isOpen: true,
      title,
      url: previewUrl,
      isPdf,
      dimensions,
      source,
      filename,
    });
  };

  const closePreview = () => {
    if (activeBlobUrlRef.current) {
      URL.revokeObjectURL(activeBlobUrlRef.current);
      activeBlobUrlRef.current = null;
    }
    setPreviewModal(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const data = new FormData();
      data.append('companyName', formData.companyName || '');
      data.append('openingHours', formData.openingHours || '');
      data.append('contactNumber', formData.contactNumber || '');
      data.append('otherContactNumber', formData.otherContactNumber || '');
      data.append('whatsappNumber', formData.whatsappNumber || '');
      data.append('mailId', formData.mailId || '');
      data.append('otherMailId', formData.otherMailId || '');
      data.append('addressLink', formData.addressLink || '');
      data.append('gstNumber', formData.gstNumber || '');
      data.append('address', formData.address || '');
      data.append('addressIframe', formData.addressIframe || '');

      // Append newly chosen files if present; otherwise server preserves existing asset
      if (selectedFiles.favicon) {
        data.append('favicon', selectedFiles.favicon);
      }
      if (selectedFiles.headerLogo) {
        data.append('headerLogo', selectedFiles.headerLogo);
      }
      if (selectedFiles.footerLogo) {
        data.append('footerLogo', selectedFiles.footerLogo);
      }
      if (selectedFiles.loader) {
        data.append('loader', selectedFiles.loader);
      }
      if (selectedFiles.brochureDownload) {
        data.append('brochureDownload', selectedFiles.brochureDownload);
      }

      const res = await fetch('/api/admin/settings/project', {
        method: 'PUT',
        body: data,
      });

      const result = await res.json();
      if (result.success) {
        setMessage({ text: 'Project details updated successfully!', type: 'success' });
        setFormData(result.data);
        setSelectedFiles({});
        // Reset file inputs back to native "No file chosen" state
        if (faviconInputRef.current) faviconInputRef.current.value = '';
        if (headerLogoInputRef.current) headerLogoInputRef.current.value = '';
        if (footerLogoInputRef.current) footerLogoInputRef.current.value = '';
        if (loaderInputRef.current) loaderInputRef.current.value = '';
        if (brochureInputRef.current) brochureInputRef.current.value = '';
      } else {
        setMessage({ text: result.error || 'Failed to update project details', type: 'error' });
      }
    } catch (err: any) {
      setMessage({ text: err.message || 'Network error occurred', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Title - Exact match to Screenshot 1: clean header with no explanatory subtitle */}
      <div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">Edit Project Details</h1>
      </div>

      {message && (
        <div
          className={`p-3 rounded flex items-center text-xs font-semibold ${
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

      {/* Main Form - Exact Match to Screenshot 1 */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-md border border-slate-200 shadow-xs p-6 space-y-4"
      >
        {/* Row 1: Company Name *, Favicon *, Header Logo *, Footer Logo * */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Company Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              required
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Favicon <span className="text-rose-600">*</span>
            </label>
            <div className="space-y-1">
              <input
                ref={faviconInputRef}
                type="file"
                name="favicon"
                accept=".ico,.png,.svg,image/x-icon,image/png,image/svg+xml"
                onChange={(e) => handleFileChange('favicon', e)}
                className="w-full h-[34px] px-2 py-1 border border-slate-300 rounded text-xs text-slate-600 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border file:border-slate-300 file:text-xs file:font-normal file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer bg-white"
              />
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-medium text-rose-600">Size : 16 * 16</span>
                <button
                  type="button"
                  onClick={() => openPreview('favicon', 'Favicon Preview', '16 × 16')}
                  title="Preview Favicon"
                  className="inline-flex items-center text-[#0d6efd] hover:text-blue-800 transition-colors cursor-pointer p-0.5"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Header Logo <span className="text-rose-600">*</span>
            </label>
            <div className="space-y-1">
              <input
                ref={headerLogoInputRef}
                type="file"
                name="headerLogo"
                accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={(e) => handleFileChange('headerLogo', e)}
                className="w-full h-[34px] px-2 py-1 border border-slate-300 rounded text-xs text-slate-600 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border file:border-slate-300 file:text-xs file:font-normal file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer bg-white"
              />
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-medium text-rose-600">Size : 250 * 100</span>
                <button
                  type="button"
                  onClick={() => openPreview('headerLogo', 'Header Logo Preview', '250 × 100')}
                  title="Preview Header Logo"
                  className="inline-flex items-center text-[#0d6efd] hover:text-blue-800 transition-colors cursor-pointer p-0.5"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Footer Logo <span className="text-rose-600">*</span>
            </label>
            <div className="space-y-1">
              <input
                ref={footerLogoInputRef}
                type="file"
                name="footerLogo"
                accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={(e) => handleFileChange('footerLogo', e)}
                className="w-full h-[34px] px-2 py-1 border border-slate-300 rounded text-xs text-slate-600 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border file:border-slate-300 file:text-xs file:font-normal file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer bg-white"
              />
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-medium text-rose-600">Size : 250 * 100</span>
                <button
                  type="button"
                  onClick={() => openPreview('footerLogo', 'Footer Logo Preview', '250 × 100')}
                  title="Preview Footer Logo"
                  className="inline-flex items-center text-[#0d6efd] hover:text-blue-800 transition-colors cursor-pointer p-0.5"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Loader *, Opening Hours *, Contact Number *, Other Contact Number */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Loader <span className="text-rose-600">*</span>
            </label>
            <div className="space-y-1">
              <input
                ref={loaderInputRef}
                type="file"
                name="loader"
                accept=".gif,.png,.webp,.svg,image/gif,image/png,image/webp,image/svg+xml"
                onChange={(e) => handleFileChange('loader', e)}
                className="w-full h-[34px] px-2 py-1 border border-slate-300 rounded text-xs text-slate-600 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border file:border-slate-300 file:text-xs file:font-normal file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer bg-white"
              />
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-medium text-rose-600">Size : 16 * 16</span>
                <button
                  type="button"
                  onClick={() => openPreview('loader', 'Loader Preview', '16 × 16')}
                  title="Preview Loader"
                  className="inline-flex items-center text-[#0d6efd] hover:text-blue-800 transition-colors cursor-pointer p-0.5"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Opening Hours <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              name="openingHours"
              value={formData.openingHours}
              onChange={handleChange}
              required
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="Monday To Saturday <br> 10:30 AM To 07:00 PM"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Contact Number <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="+91 95862 48516"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Other Contact Number
            </label>
            <input
              type="text"
              name="otherContactNumber"
              value={formData.otherContactNumber}
              onChange={handleChange}
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white placeholder:text-slate-400"
              placeholder="Landline Number"
            />
          </div>
        </div>

        {/* Row 3: Whatsapp Number, Mail Id *, Other Mail ID, Address Link * */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Whatsapp Number
            </label>
            <input
              type="text"
              name="whatsappNumber"
              value={formData.whatsappNumber}
              onChange={handleChange}
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="+91 95862 48516"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Mail Id <span className="text-rose-600">*</span>
            </label>
            <input
              type="email"
              name="mailId"
              value={formData.mailId}
              onChange={handleChange}
              required
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="info@aarniktechnology.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Other Mail ID
            </label>
            <input
              type="email"
              name="otherMailId"
              value={formData.otherMailId}
              onChange={handleChange}
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white placeholder:text-slate-400"
              placeholder="Mail Id"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Address Link <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              name="addressLink"
              value={formData.addressLink}
              onChange={handleChange}
              required
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="https://maps.app.goo.gl/HAwYTRtE8PxNrx7"
            />
          </div>
        </div>

        {/* Row 4: GST Number, Brochure download *, Address * (occupies 2 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              GST Number
            </label>
            <input
              type="text"
              name="gstNumber"
              value={formData.gstNumber}
              onChange={handleChange}
              className="w-full h-[34px] px-3 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 bg-white"
              placeholder="24BBZPP8049L1ZD"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Brochure download <span className="text-rose-600">*</span>
            </label>
            <div className="space-y-1">
              <input
                ref={brochureInputRef}
                type="file"
                name="brochureDownload"
                accept=".pdf,application/pdf"
                onChange={(e) => handleFileChange('brochureDownload', e)}
                className="w-full h-[34px] px-2 py-1 border border-slate-300 rounded text-xs text-slate-600 file:mr-2 file:py-0.5 file:px-2 file:rounded file:border file:border-slate-300 file:text-xs file:font-normal file:bg-slate-100 hover:file:bg-slate-200 cursor-pointer bg-white"
              />
              <div className="flex items-center space-x-1.5">
                <span className="text-[11px] font-medium text-rose-600">Size : 500 * 500</span>
                <button
                  type="button"
                  onClick={() => openPreview('brochureDownload', 'Brochure PDF Preview', 'PDF Document', true)}
                  title="Preview Brochure"
                  className="inline-flex items-center text-[#0d6efd] hover:text-blue-800 transition-colors cursor-pointer p-0.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Address <span className="text-rose-600">*</span>
            </label>
            <textarea
              name="address"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-blue-500 resize-y bg-white"
              placeholder="202, Aarya Arcade, Mithakhali Six Rd, Navrangpura, Ahmedabad, Gujarat 380009"
            />
          </div>
        </div>

        {/* Row 5: Address iFrame * (occupies 2 columns, remaining 2 columns remain empty per reference) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-5 gap-y-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-800 mb-1">
              Address iFrame <span className="text-rose-600">*</span>
            </label>
            <textarea
              name="addressIframe"
              rows={3}
              value={formData.addressIframe}
              onChange={handleChange}
              required
              className="w-full px-3 py-1.5 border border-slate-300 rounded text-xs font-mono text-slate-700 focus:outline-none focus:border-blue-500 resize-y bg-white"
              placeholder='<iframe src="https://www.google.com/maps/embed?..."></iframe>'
            />
          </div>
          {/* Columns 3 and 4 intentionally left blank to match Screenshot 1 reference */}
          <div className="hidden md:block md:col-span-2" />
        </div>

        {/* Bottom Section: Compact blue Update button aligned to the left */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 bg-[#0d6efd] hover:bg-blue-700 text-white rounded text-xs font-semibold shadow-xs transition-colors flex items-center disabled:opacity-50 cursor-pointer"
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

      {/* Interactive Asset Preview Modal */}
      {previewModal && previewModal.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
          onClick={closePreview}
        >
          <div
            className="bg-white rounded-lg shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50">
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-bold text-slate-800">{previewModal.title}</h3>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                    previewModal.source === 'new'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {previewModal.source === 'new' ? 'Newly Selected' : 'Current Saved'}
                </span>
              </div>
              <button
                type="button"
                onClick={closePreview}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col items-center justify-center min-h-[220px] bg-slate-100/50">
              {previewModal.isPdf ? (
                <div className="text-center space-y-3 py-4">
                  <div className="w-16 h-16 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center mx-auto shadow-xs">
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {previewModal.filename || 'Brochure PDF Document'}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {previewModal.dimensions}
                    </p>
                  </div>
                  {previewModal.url && (
                    <a
                      href={previewModal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline pt-2"
                    >
                      <span>Open PDF in New Window</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1" />
                    </a>
                  )}
                </div>
              ) : previewModal.url ? (
                <div className="space-y-4 text-center">
                  <div className="p-4 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:12px_12px] bg-white rounded-lg border border-slate-200 inline-block shadow-inner max-w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewModal.url}
                      alt={previewModal.title}
                      className="max-h-56 max-w-full object-contain mx-auto"
                    />
                  </div>
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-700">Dimensions:</span> {previewModal.dimensions}
                    {previewModal.filename && (
                      <span className="ml-3 font-mono text-[11px] text-slate-400">
                        ({previewModal.filename})
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-slate-400">
                  No asset has been uploaded or configured yet.
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-xs">
              <span className="text-[11px] text-slate-500">
                Press <kbd className="px-1.5 py-0.5 bg-white border border-slate-300 rounded text-[10px] shadow-2xs">ESC</kbd> to exit
              </span>
              <button
                type="button"
                onClick={closePreview}
                className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded text-xs transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
