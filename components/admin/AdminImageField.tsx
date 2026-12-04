'use client';

import React, { useRef, useState } from 'react';
import { FolderOpen, Loader2, Trash2, Upload, AlertCircle, Image as ImageIcon } from 'lucide-react';
import MediaPickerModal from './MediaPickerModal';
import {
  ALLOWED_IMAGE_ACCEPT,
  resolveImageUrl,
  validateClientImageFile,
} from '@/lib/resolve-image';

interface AdminImageFieldProps {
  label?: string;
  required?: boolean;
  value: string;
  onChange: (url: string) => void;
  folderPath?: string;
  placeholder?: string;
  helperText?: string;
  showUrlInput?: boolean;
  previewClassName?: string;
  id?: string;
  name?: string;
}

export default function AdminImageField({
  label,
  required = false,
  value,
  onChange,
  folderPath = '/uploads',
  placeholder = '/media/... or https://...',
  helperText = 'Images only (PNG, JPG, WebP, GIF, SVG, ICO, AVIF). Max size: 5 MB.',
  showUrlInput = true,
  previewClassName = 'h-20 w-auto max-w-[200px] object-contain rounded-lg border border-slate-200 bg-slate-50 p-1',
  id,
  name,
}: AdminImageFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handlePickedFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateClientImageFile(file);
    if (!validation.valid) {
      setError(validation.error || 'Only image files up to 5 MB are allowed.');
      setSelectedFileName('');
      e.target.value = '';
      return;
    }

    setError(null);
    setSelectedFileName(file.name);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('folderPath', folderPath);
      formData.append('visibility', 'public');
      formData.append('autoRenameDuplicate', 'true');
      formData.append('mode', 'image');
      formData.append('imageOnly', 'true');
      formData.append('file', file);

      const res = await fetch('/api/admin/uploads/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.file?.publicUrl) {
        throw new Error(data.error || 'Image upload failed');
      }

      onChange(data.file.publicUrl);
    } catch (err: any) {
      setError(err?.message || 'Failed uploading image');
      setSelectedFileName('');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const resolvedSrc = resolveImageUrl(value);

  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Native-style Choose File bar + Select from Uploads */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex-1 min-w-[230px] flex items-center border border-slate-300 rounded-lg bg-white overflow-hidden">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 border-r border-slate-300 inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 shrink-0"
          >
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600" />
            ) : (
              <Upload className="w-3.5 h-3.5 text-slate-600" />
            )}
            <span>{uploading ? 'Uploading...' : 'Choose File'}</span>
          </button>
          <span className="px-3 py-2 text-xs text-slate-500 truncate flex-1">
            {selectedFileName || (value ? value : 'No file chosen')}
          </span>
          <input
            ref={inputRef}
            type="file"
            accept={ALLOWED_IMAGE_ACCEPT}
            onChange={handlePickedFile}
            className="hidden"
          />
        </div>

        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer shrink-0"
        >
          <FolderOpen className="w-3.5 h-3.5" />
          <span>Select from Uploads</span>
        </button>

        {value && (
          <button
            type="button"
            onClick={() => {
              onChange('');
              setSelectedFileName('');
              setError(null);
            }}
            title="Clear image"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium transition-colors cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="sr-only sm:not-sr-only">Clear</span>
          </button>
        )}
      </div>

      {showUrlInput && (
        <div className="relative">
          <ImageIcon className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id={id}
            name={name}
            type="text"
            value={value}
            onChange={(e) => {
              setError(null);
              onChange(e.target.value);
            }}
            placeholder={placeholder}
            className="w-full text-xs border border-slate-300 rounded-lg pl-8 pr-3 py-1.5 text-slate-700 bg-slate-50/50 focus:bg-white focus:outline-none focus:border-blue-500"
          />
        </div>
      )}

      {error && (
        <div className="flex items-center gap-1.5 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {helperText && !error && (
        <p className="text-[11px] text-slate-500">{helperText}</p>
      )}

      {resolvedSrc && (
        <div className="pt-1 flex items-center gap-3">
          <img
            src={resolvedSrc}
            alt={label || 'Uploaded image preview'}
            className={previewClassName}
          />
        </div>
      )}

      <MediaPickerModal
        isOpen={pickerOpen}
        initialPath={folderPath}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => {
          setError(null);
          setSelectedFileName('');
          onChange(url);
        }}
      />
    </div>
  );
}
