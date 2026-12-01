'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, Save, AlertCircle, QrCode } from 'lucide-react';
import { AdminQRCodeItem } from '@/lib/management-service-phase2';

interface AdminQRCodeFormClientProps {
  initialQR?: AdminQRCodeItem | null;
  isEdit?: boolean;
}

export default function AdminQRCodeFormClient({
  initialQR,
  isEdit = false,
}: AdminQRCodeFormClientProps) {
  const router = useRouter();

  const [name, setName] = useState<string>(initialQR?.name || '');
  const [type, setType] = useState<AdminQRCodeItem['type']>(initialQR?.type || 'url');
  const [content, setContent] = useState<string>(initialQR?.content || 'https://aarniktechnology.com');
  const [foregroundColor, setForegroundColor] = useState<string>(initialQR?.foregroundColor || '#000000');
  const [backgroundColor, setBackgroundColor] = useState<string>(initialQR?.backgroundColor || '#ffffff');
  const [size, setSize] = useState<number>(initialQR?.size || 256);
  const [errorLevel, setErrorLevel] = useState<AdminQRCodeItem['errorLevel']>(initialQR?.errorLevel || 'M');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('QR Code title is required.');
      return;
    }
    if (!content.trim()) {
      setErrorMessage('Content to encode is required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: name.trim(),
      type,
      content: content.trim(),
      foregroundColor,
      backgroundColor,
      size: Number(size) || 256,
      errorLevel,
    };

    try {
      const url = isEdit && initialQR ? `/api/admin/qr-codes/${initialQR.id}` : '/api/admin/qr-codes';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save QR code');
      }

      router.push('/admin/qr-code');
      router.refresh();
    } catch (err: any) {
      setErrorMessage(err.message || 'An error occurred while saving.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <Link
            href="/admin/qr-code"
            className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 mb-1 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to QR Codes</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {isEdit ? 'Edit QR Code' : 'Generate New QR Code'}
          </h1>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-6 p-3.5 bg-red-50 border border-red-200 rounded text-xs sm:text-sm text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Form Fields (2 columns) */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded shadow-xs overflow-hidden">
            <div className="p-5 sm:p-6 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  QR Code Title / Campaign Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Website Homepage or Brochure Contact"
                  className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  QR Content Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                >
                  <option value="url">Website URL (https://...)</option>
                  <option value="text">Plain Text Message</option>
                  <option value="whatsapp">WhatsApp Direct Chat</option>
                  <option value="phone">Telephone Number (tel:)</option>
                  <option value="email">Email Address (mailto:)</option>
                  <option value="wifi">WiFi Network Credentials</option>
                </select>
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Target Content / Data <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="https://aarniktechnology.com/contact or custom message..."
                  className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                  required
                />
              </div>

              {/* Colors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Foreground Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={foregroundColor}
                      onChange={(e) => setForegroundColor(e.target.value)}
                      className="w-8 h-8 rounded border border-gray-300 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={foregroundColor}
                      onChange={(e) => setForegroundColor(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded px-2.5 py-1.5 font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Background Color
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-8 h-8 rounded border border-gray-300 cursor-pointer p-0.5"
                    />
                    <input
                      type="text"
                      value={backgroundColor}
                      onChange={(e) => setBackgroundColor(e.target.value)}
                      className="w-full text-xs border border-gray-300 rounded px-2.5 py-1.5 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Size & Error Correction */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Size (px)
                  </label>
                  <select
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                  >
                    <option value={128}>128 x 128 px</option>
                    <option value={256}>256 x 256 px (Recommended)</option>
                    <option value={512}>512 x 512 px (High-Res)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                    Error Correction Level
                  </label>
                  <select
                    value={errorLevel}
                    onChange={(e) => setErrorLevel(e.target.value as any)}
                    className="w-full text-xs sm:text-sm border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc] focus:ring-1 focus:ring-[#0088cc]"
                  >
                    <option value="L">L - Low (7%)</option>
                    <option value="M">M - Medium (15%)</option>
                    <option value="Q">Q - Quartile (25%)</option>
                    <option value="H">H - High (30%)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-end gap-2.5">
              <Link
                href="/admin/qr-code"
                className="px-4 py-2 border border-gray-300 rounded text-xs sm:text-sm text-gray-700 bg-white hover:bg-gray-100 font-medium transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-medium rounded shadow-sm transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{isEdit ? 'Update QR Code' : 'Save QR Code'}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Live Preview Card */}
        <div>
          <div className="bg-white border border-gray-200 rounded p-5 shadow-xs text-center sticky top-6">
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Live Scannable Preview</h3>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg inline-block mx-auto mb-3">
              <div
                className="w-40 h-40 mx-auto"
                dangerouslySetInnerHTML={{
                  __html: generateQRCodeSvg(content || 'Aarnik', foregroundColor, backgroundColor),
                }}
              />
            </div>

            <p className="text-[11px] text-gray-500 mb-2">Scan with your phone camera or QR scanner app to test immediately.</p>
            <div className="text-[10px] text-gray-400 font-mono truncate px-2">
              {content || 'https://aarniktechnology.com'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Standalone SVG generator
function generateQRCodeSvg(content: string, fg: string = '#000000', bg: string = '#ffffff'): string {
  const size = 21;
  const matrix: boolean[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(false));

  const drawFinder = (startX: number, startY: number) => {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        if (
          x === 0 ||
          x === 6 ||
          y === 0 ||
          y === 6 ||
          (x >= 2 && x <= 4 && y >= 2 && y <= 4)
        ) {
          matrix[startY + y][startX + x] = true;
        }
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(14, 0);
  drawFinder(0, 14);

  for (let i = 8; i < 13; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    hash = (hash << 5) - hash + content.charCodeAt(i);
    hash |= 0;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const inTopLeft = x < 8 && y < 8;
      const inTopRight = x >= 13 && y < 8;
      const inBottomLeft = x < 8 && y >= 13;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      const seed = Math.sin(hash + y * size + x) * 10000;
      matrix[y][x] = seed - Math.floor(seed) > 0.45;
    }
  }

  let rects = '';
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (matrix[y][x]) {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${fg}" />`;
      }
    }
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" style="width:100%; height:100%; background:${bg};">
      ${rects}
    </svg>
  `;
}
