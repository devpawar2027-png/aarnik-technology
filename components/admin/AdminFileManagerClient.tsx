'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Folder,
  File,
  Upload,
  FolderPlus,
  Search,
  ChevronRight,
  MoreVertical,
  Trash2,
  Copy,
  ExternalLink,
  Loader2,
  AlertCircle,
  X,
  Check,
  Eye,
  FileText,
  Image as ImageIcon,
  HardDrive,
  RefreshCw,
} from 'lucide-react';
import type { AdminFileManagerItem } from '@/lib/management-types';

interface AdminFileManagerClientProps {
  initialFolders: AdminFileManagerItem[];
  initialFiles: AdminFileManagerItem[];
  initialBreadcrumb: Array<{ name: string; path: string }>;
}

export default function AdminFileManagerClient({
  initialFolders,
  initialFiles,
  initialBreadcrumb,
}: AdminFileManagerClientProps) {
  const [currentPath, setCurrentPath] = useState<string>('/uploads');
  const [folders, setFolders] = useState<AdminFileManagerItem[]>(initialFolders || []);
  const [files, setFiles] = useState<AdminFileManagerItem[]>(initialFiles || []);
  const [breadcrumb, setBreadcrumb] = useState(initialBreadcrumb || [{ name: 'Root', path: '/uploads' }]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // New folder modal
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  // Upload modal
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadFileUrl, setUploadFileUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // File Preview modal
  const [previewFile, setPreviewFile] = useState<AdminFileManagerItem | null>(null);

  // Delete modal
  const [deleteTarget, setDeleteTarget] = useState<AdminFileManagerItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Copy feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchDirectory = async (targetPath: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/uploads?path=${encodeURIComponent(targetPath)}`);
      const data = await res.json();
      if (data.success) {
        setFolders(data.folders || []);
        setFiles(data.files || []);
        setBreadcrumb(data.breadcrumb || [{ name: 'Root', path: '/uploads' }]);
        setCurrentPath(targetPath);
      } else {
        setErrorMessage(data.error || 'Failed to open directory');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error fetching directory');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateFolder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    setIsCreatingFolder(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/admin/uploads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_folder',
          name: newFolderName.trim(),
          parentPath: currentPath,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to create folder');
      }

      setNewFolderName('');
      setIsFolderModalOpen(false);
      setSuccessMessage(`Folder created successfully!`);
      setTimeout(() => setSuccessMessage(null), 3000);
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error creating folder');
    } finally {
      setIsCreatingFolder(false);
    }
  };

  const handleUploadFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFileName.trim()) return;

    setIsUploading(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/admin/uploads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'upload_file',
          name: uploadFileName.trim(),
          folderPath: currentPath,
          url:
            uploadFileUrl.trim() ||
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
          size: 345000,
          mimeType: uploadFileName.endsWith('.png') ? 'image/png' : 'image/jpeg',
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to upload file');
      }

      setUploadFileName('');
      setUploadFileUrl('');
      setIsUploadModalOpen(false);
      setSuccessMessage(`File uploaded successfully!`);
      setTimeout(() => setSuccessMessage(null), 3000);
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error uploading file');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDeleteItem = async () => {
    if (!deleteTarget) return;

    setIsDeleting(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/uploads?id=${encodeURIComponent(deleteTarget.id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Delete failed');
      }

      setDeleteTarget(null);
      setSuccessMessage(`Item deleted successfully.`);
      setTimeout(() => setSuccessMessage(null), 3000);
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err.message || 'Error executing delete');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyLink = (file: AdminFileManagerItem) => {
    const link = file.url || window.location.origin + file.path;
    navigator.clipboard.writeText(link);
    setCopiedId(file.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter items by search query
  const filteredFolders = folders.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredFiles = files.filter((f) =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">Uploads Directory</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Cloud file manager for images, media assets, brochures, and application resources.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setIsFolderModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs sm:text-sm font-medium rounded shadow-xs transition-colors"
          >
            <FolderPlus className="w-4 h-4 text-amber-500" />
            <span>New Folder</span>
          </button>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#0088cc] hover:bg-[#0077b5] text-white text-xs sm:text-sm font-medium rounded shadow-xs transition-colors"
          >
            <Upload className="w-4 h-4" />
            <span>Upload File</span>
          </button>
        </div>
      </div>

      {/* Alert Messages */}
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

      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded text-xs text-green-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0 text-green-600" />
            <span>{successMessage}</span>
          </div>
          <button onClick={() => setSuccessMessage(null)} className="text-green-500 hover:text-green-700">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Explorer Navigation & Search Bar */}
      <div className="bg-white border border-gray-200 rounded p-3 mb-4 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Breadcrumb Path */}
        <div className="flex items-center gap-1.5 text-xs text-gray-600 overflow-x-auto py-1">
          <HardDrive className="w-4 h-4 text-gray-500 shrink-0 mr-1" />
          {breadcrumb.map((crumb, idx) => (
            <React.Fragment key={crumb.path}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />}
              <button
                type="button"
                onClick={() => fetchDirectory(crumb.path)}
                className={`font-medium hover:text-[#0088cc] transition-colors whitespace-nowrap ${
                  idx === breadcrumb.length - 1 ? 'text-[#0088cc] font-semibold' : 'text-gray-700'
                }`}
              >
                {crumb.name}
              </button>
            </React.Fragment>
          ))}
          {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0088cc] ml-2 shrink-0" />}
        </div>

        {/* Search & Refresh */}
        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search in this folder..."
              className="w-full text-xs border border-gray-300 rounded pl-8 pr-3 py-1.5 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => fetchDirectory(currentPath)}
            title="Refresh Directory"
            className="p-1.5 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded border border-gray-200 transition-colors shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Folders Section - Matching Screenshot 5 Cards */}
      <div className="mb-6">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center justify-between">
          <span>Folders ({filteredFolders.length})</span>
          <span className="text-[11px] font-normal text-gray-400">Double-click or click to open</span>
        </h2>

        {filteredFolders.length === 0 ? (
          <div className="p-4 bg-white border border-dashed border-gray-200 rounded text-center text-xs text-gray-400">
            No folders in this directory.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {filteredFolders.map((folder) => (
              <div
                key={folder.id}
                onClick={() => fetchDirectory(folder.path)}
                className="group relative bg-white border border-gray-200 hover:border-[#0088cc] rounded p-3 shadow-xs hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-9 h-9 rounded bg-amber-50 group-hover:bg-blue-50 text-amber-500 group-hover:text-[#0088cc] flex items-center justify-center transition-colors">
                    <Folder className="w-5 h-5 fill-current" />
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDeleteTarget(folder);
                    }}
                    title="Delete Folder"
                    className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 rounded transition-opacity"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-gray-800 truncate group-hover:text-[#0088cc] transition-colors">
                    {folder.name}
                  </h3>
                  <p className="text-[10px] text-gray-400 mt-0.5 truncate">{folder.modifiedAt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Files Section */}
      <div>
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
          Files ({filteredFiles.length})
        </h2>

        {filteredFiles.length === 0 ? (
          <div className="p-6 bg-white border border-dashed border-gray-200 rounded text-center text-xs text-gray-400">
            No files found in this folder. Click &ldquo;Upload File&rdquo; to add assets here.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredFiles.map((file) => {
              const isImage = file.mimeType?.startsWith('image') || ['png', 'jpg', 'jpeg', 'webp', 'svg'].includes(file.extension || '');

              return (
                <div
                  key={file.id}
                  className="group relative bg-white border border-gray-200 hover:border-[#0088cc] rounded overflow-hidden shadow-xs hover:shadow-sm transition-all flex flex-col"
                >
                  {/* Thumbnail area */}
                  <div
                    onClick={() => setPreviewFile(file)}
                    className="relative w-full h-28 bg-gray-100 flex items-center justify-center overflow-hidden cursor-pointer"
                  >
                    {isImage && file.url ? (
                      <img
                        src={file.url}
                        alt={file.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <FileText className="w-8 h-8 text-gray-400" />
                    )}

                    <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  {/* File Info */}
                  <div className="p-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4
                        className="text-xs font-medium text-gray-800 truncate"
                        title={file.name}
                      >
                        {file.name}
                      </h4>
                      <div className="flex items-center justify-between text-[10px] text-gray-400 mt-1">
                        <span>{file.formattedSize || 'N/A'}</span>
                        <span className="uppercase font-semibold">{file.extension}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-2.5 pt-2 border-t border-gray-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleCopyLink(file)}
                        title="Copy Public Link"
                        className="p-1 text-gray-500 hover:text-[#0088cc] rounded text-xs flex items-center gap-1 transition-colors"
                      >
                        {copiedId === file.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-green-600" />
                            <span className="text-[10px] text-green-600">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="text-[10px]">Copy</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(file)}
                        title="Delete File"
                        className="p-1 text-gray-400 hover:text-red-600 rounded transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* New Folder Modal */}
      {isFolderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">Create New Folder</h3>
              <button
                onClick={() => setIsFolderModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateFolder}>
              <div className="mb-4">
                <label className="block text-xs text-gray-600 mb-1">Folder Name</label>
                <input
                  type="text"
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="e.g. certificates or brochures"
                  className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc]"
                  autoFocus
                  required
                />
                <p className="text-[10px] text-gray-400 mt-1">
                  Will be created under: <code>{currentPath}</code>
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 text-xs">
                <button
                  type="button"
                  disabled={isCreatingFolder}
                  onClick={() => setIsFolderModalOpen(false)}
                  className="px-3 py-1.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreatingFolder || !newFolderName.trim()}
                  className="px-3.5 py-1.5 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded font-medium flex items-center gap-1.5"
                >
                  {isCreatingFolder && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Create</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Upload File Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-5 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">Upload Media Asset</h3>
              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleUploadFile}>
              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">File Name (with extension) *</label>
                  <input
                    type="text"
                    value={uploadFileName}
                    onChange={(e) => setUploadFileName(e.target.value)}
                    placeholder="e.g. company-brochure-2026.pdf or photo-1.jpg"
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-600 mb-1">Source URL / Upload Source</label>
                  <input
                    type="text"
                    value={uploadFileUrl}
                    onChange={(e) => setUploadFileUrl(e.target.value)}
                    placeholder="https://... (leave blank for sample stock asset)"
                    className="w-full text-xs border border-gray-300 rounded px-3 py-2 bg-white text-gray-900 focus:outline-none focus:border-[#0088cc]"
                  />
                </div>

                <div className="p-2.5 bg-gray-50 border border-gray-200 rounded text-[11px] text-gray-500">
                  Target folder: <strong>{currentPath}</strong>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 text-xs">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3 py-1.5 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isUploading || !uploadFileName.trim()}
                  className="px-3.5 py-1.5 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded font-medium flex items-center gap-1.5"
                >
                  {isUploading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Upload</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* File Preview Modal */}
      {previewFile && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg overflow-hidden max-w-2xl w-full shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
              <div>
                <h3 className="text-sm font-semibold text-gray-800">{previewFile.name}</h3>
                <span className="text-xs text-gray-500">{previewFile.path}</span>
              </div>
              <button
                onClick={() => setPreviewFile(null)}
                className="text-gray-400 hover:text-gray-600 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-gray-900 flex items-center justify-center max-h-[60vh] overflow-hidden">
              {previewFile.url ? (
                <img
                  src={previewFile.url}
                  alt={previewFile.name}
                  className="max-h-[50vh] max-w-full object-contain rounded"
                />
              ) : (
                <FileText className="w-16 h-16 text-gray-400" />
              )}
            </div>
            <div className="px-4 py-3 bg-gray-50 flex items-center justify-between text-xs text-gray-600">
              <span>Size: <strong>{previewFile.formattedSize}</strong> | Modified: <strong>{previewFile.modifiedAt}</strong></span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyLink(previewFile)}
                  className="px-3 py-1.5 bg-white border border-gray-300 rounded text-gray-700 font-medium hover:bg-gray-100 flex items-center gap-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 rounded text-gray-700 font-medium"
                >
                  Close
                </button>
              </div>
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
              Are you sure you want to delete {deleteTarget.type === 'folder' ? 'folder' : 'file'}{' '}
              <strong>&ldquo;{deleteTarget.name}&rdquo;</strong>?
              {deleteTarget.type === 'folder' && ' Folders containing files cannot be deleted until emptied.'}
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
                onClick={handleDeleteItem}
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
