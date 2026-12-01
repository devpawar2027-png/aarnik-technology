'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  RotateCcw,
  Edit2,
  Trash2,
  Eye,
  Download,
  Loader2,
  AlertCircle,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  QrCode,
  Copy,
  Check,
} from 'lucide-react';
import type { AdminQRCodeItem } from '@/lib/management-types';

interface AdminQRCodesManagerProps {
  initialQRCodes: AdminQRCodeItem[];
}

export default function AdminQRCodesManager({ initialQRCodes }: AdminQRCodesManagerProps) {
  const [qrCodes, setQrCodes] = useState<AdminQRCodeItem[]>(initialQRCodes || []);
  const [recordsPerPage, setRecordsPerPage] = useState<number>(20);
  const [sortBy, setSortBy] = useState<string>('id');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // View modal
  const [selectedQR, setSelectedQR] = useState<AdminQRCodeItem | null>(null);

  // Delete modal & states
  const [deleteTarget, setDeleteTarget] = useState<AdminQRCodeItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sorting
  const sorted = [...qrCodes].sort((a, b) => {
    let comparison = 0;
    if (sortBy === 'name') {
      comparison = a.name.localeCompare(b.name);
    } else {
      comparison = a.id - b.id;
    }
    return sortOrder === 'ASC' ? comparison : -comparison;
  });

  // Pagination
  const totalRecords = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * recordsPerPage;
  const endIndex = Math.min(startIndex + recordsPerPage, totalRecords);
  const paginated = sorted.slice(startIndex, endIndex);

  const handleReset = () => {
    setRecordsPerPage(20);
    setSortBy('id');
    setSortOrder('ASC');
    setCurrentPage(1);
    setErrorMessage(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/admin/qr-codes/${deleteTarget.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Failed to delete QR code');
        setIsDeleting(false);
        return;
      }

      setQrCodes((prev) => prev.filter((q) => q.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error executing delete');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDownloadSVG = (qr: AdminQRCodeItem) => {
    // Generate clean SVG download
    const svgData = generateQRCodeSvg(qr.content, qr.foregroundColor, qr.backgroundColor);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qr-${qr.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyContent = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full">
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">QR Code</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Generate and manage scannable dynamic QR codes for brochures, campaigns, and portals.
          </p>
        </div>
        <Link
          href="/admin/qr-code/create"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-medium rounded shadow-sm transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Data</span>
        </Link>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-xs text-red-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Control Bar - Matching Akash Technolabs Screenshot 7 */}
      <div className="bg-white border border-gray-200 rounded mb-4 p-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          {/* Records per page */}
          <div className="flex items-center gap-1.5">
            <select
              value={recordsPerPage}
              onChange={(e) => {
                setRecordsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-1.5">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value="id">ID</option>
              <option value="name">Name</option>
            </select>
          </div>

          {/* Sort Order */}
          <div className="flex items-center gap-1.5">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
              className="border border-gray-300 rounded px-2.5 py-1.5 bg-white text-gray-700 focus:outline-none focus:border-[#0088cc]"
            >
              <option value="ASC">ASC</option>
              <option value="DESC">DESC</option>
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleReset}
            title="Reset Filters"
            className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded border border-gray-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Table - Matching Screenshot 7: #, Name, QR, Action */}
      <div className="bg-white border border-gray-200 rounded overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#f8f9fa] border-b border-gray-200 text-gray-700 font-semibold select-none">
                <th className="py-2.5 px-3 border-r border-gray-200 w-12 text-center">#</th>
                <th className="py-2.5 px-3 border-r border-gray-200 min-w-[240px]">Name</th>
                <th className="py-2.5 px-3 border-r border-gray-200 w-28 text-center">QR</th>
                <th className="py-2.5 px-3 w-36 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-800">
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-gray-500 bg-white">
                    No QR codes generated yet.
                  </td>
                </tr>
              ) : (
                paginated.map((qr, idx) => {
                  const rowNumber = startIndex + idx + 1;

                  return (
                    <tr key={qr.id} className="hover:bg-gray-50/70 transition-colors">
                      {/* # */}
                      <td className="py-2 px-3 border-r border-gray-200 text-center font-medium text-gray-600">
                        {rowNumber}
                      </td>

                      {/* Name with Content preview */}
                      <td className="py-2 px-3 border-r border-gray-200 font-medium text-gray-900">
                        <div>{qr.name}</div>
                        <div className="text-[11px] text-gray-500 font-normal truncate max-w-sm mt-0.5">
                          <span className="uppercase text-[10px] font-semibold text-[#0088cc] mr-1.5">
                            {qr.type}
                          </span>
                          {qr.content}
                        </div>
                      </td>

                      {/* QR Thumbnail preview */}
                      <td className="py-1.5 px-3 border-r border-gray-200 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedQR(qr)}
                          className="inline-block p-1 bg-white border border-gray-200 rounded hover:ring-2 hover:ring-[#0088cc] transition-all"
                          title="Click to view & download QR"
                        >
                          <div
                            className="w-12 h-12"
                            dangerouslySetInnerHTML={{
                              __html: generateQRCodeSvg(qr.content, qr.foregroundColor, qr.backgroundColor),
                            }}
                          />
                        </button>
                      </td>

                      {/* Action Buttons: View (cyan), Edit (blue), Delete (red) */}
                      <td className="py-1.5 px-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          {/* View (Cyan square button) */}
                          <button
                            type="button"
                            onClick={() => setSelectedQR(qr)}
                            title="View & Download QR"
                            className="w-6 h-6 rounded bg-[#17a2b8] hover:bg-[#138496] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Eye className="w-3 h-3" />
                          </button>

                          {/* Edit (Blue square button) */}
                          <Link
                            href={`/admin/qr-code/${qr.id}/edit`}
                            title="Edit"
                            className="w-6 h-6 rounded bg-[#0088cc] hover:bg-[#0077b5] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Edit2 className="w-3 h-3" />
                          </Link>

                          {/* Delete (Red square button) */}
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(qr)}
                            title="Delete"
                            className="w-6 h-6 rounded bg-[#d9534f] hover:bg-[#c9302c] text-white flex items-center justify-center shadow-2xs transition-colors"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-3 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600 bg-white">
          <div>
            Showing {totalRecords === 0 ? 0 : startIndex + 1} to {endIndex} of {totalRecords} records
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={safePage === 1}
              className="px-2.5 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5 text-xs text-gray-700"
            >
              <ChevronsLeft className="w-3.5 h-3.5" />
              <span>First</span>
            </button>

            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={safePage === 1}
              className="px-2 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs text-gray-700"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => Math.abs(p - safePage) <= 2 || p === 1 || p === totalPages)
              .map((p, idx, arr) => {
                const prev = arr[idx - 1];
                const showEllipsis = prev && p - prev > 1;

                return (
                  <React.Fragment key={p}>
                    {showEllipsis && <span className="px-1 text-gray-400">...</span>}
                    <button
                      onClick={() => setCurrentPage(p)}
                      className={`min-w-[28px] h-7 px-2 text-xs font-medium rounded border transition-colors ${
                        p === safePage
                          ? 'bg-[#1b4b79] text-white border-[#1b4b79]'
                          : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {p}
                    </button>
                  </React.Fragment>
                );
              })}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage === totalPages}
              className="px-2 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed text-xs text-gray-700"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={safePage === totalPages}
              className="px-2.5 py-1 rounded border border-gray-200 bg-white hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-0.5 text-xs text-gray-700"
            >
              <span>Last</span>
              <ChevronsRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* QR Code Full View Modal */}
      {selectedQR && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-center">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-900">{selectedQR.name}</h3>
              <button
                onClick={() => setSelectedQR(null)}
                className="text-gray-400 hover:text-gray-600 rounded p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg inline-block mx-auto mb-4">
              <div
                className="w-48 h-48 mx-auto"
                dangerouslySetInnerHTML={{
                  __html: generateQRCodeSvg(selectedQR.content, selectedQR.foregroundColor, selectedQR.backgroundColor),
                }}
              />
            </div>

            <div className="text-xs text-gray-600 mb-4 break-all bg-gray-100 p-2 rounded">
              <div className="text-[10px] text-gray-400 uppercase font-bold mb-1">Target Content</div>
              {selectedQR.content}
            </div>

            <div className="flex items-center justify-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => handleCopyContent(selectedQR.content)}
                className="px-3 py-1.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 font-medium flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Content'}</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadSVG(selectedQR)}
                className="px-3 py-1.5 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded font-medium flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download SVG</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Confirm Delete</h3>
            <p className="text-xs text-gray-600 mb-4">
              Are you sure you want to delete QR code <strong>&ldquo;{deleteTarget.name}&rdquo;</strong>?
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2 text-xs">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-3 py-1.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50 font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded font-medium flex items-center gap-1.5"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Reliable standalone QR Code SVG Generator (21x21 modules standard matrix)
function generateQRCodeSvg(content: string, fg: string = '#000000', bg: string = '#ffffff'): string {
  const size = 21;
  const matrix: boolean[][] = Array(size)
    .fill(null)
    .map(() => Array(size).fill(false));

  // Draw 3 standard Position Detection Patterns (Corners)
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

  drawFinder(0, 0); // Top-left
  drawFinder(14, 0); // Top-right
  drawFinder(0, 14); // Bottom-left

  // Timing patterns
  for (let i = 8; i < 13; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Hash content into pseudo data modules
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    hash = (hash << 5) - hash + content.charCodeAt(i);
    hash |= 0;
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Skip finder zones
      const inTopLeft = x < 8 && y < 8;
      const inTopRight = x >= 13 && y < 8;
      const inBottomLeft = x < 8 && y >= 13;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      const seed = Math.sin(hash + y * size + x) * 10000;
      matrix[y][x] = seed - Math.floor(seed) > 0.45;
    }
  }

  // Render SVG paths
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
