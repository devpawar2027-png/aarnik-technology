'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Folder,
  Upload,
  FolderPlus,
  Search,
  ChevronRight,
  MoreVertical,
  Trash2,
  Copy,
  Loader2,
  AlertCircle,
  X,
  Check,
  Eye,
  FileText,
  Image as ImageIcon,
  Film,
  FileSpreadsheet,
  HardDrive,
  RefreshCw,
  ArrowLeft,
  Download,
  Edit3,
  FolderInput,
  Replace,
  Info,
  Lock,
  Globe,
  Database,
  Link2,
  Sparkles,
} from 'lucide-react';
import {
  ALLOWED_IMAGE_ACCEPT,
  MAX_IMAGE_SIZE_MB,
  resolveImageUrl,
  validateClientImageFile,
} from '@/lib/resolve-image';
import type {
  AssetMigrationReport,
  AssetReferenceInfo,
  FilterOption,
  SortOption,
  UploadFileRecord,
  UploadFolderRecord,
} from '@/lib/uploads-service';

export interface DirectoryInitialData {
  currentPath: string;
  parentPath: string | null;
  currentFolder: UploadFolderRecord | null;
  folders: UploadFolderRecord[];
  files: UploadFileRecord[];
  breadcrumb: Array<{ name: string; path: string }>;
  allFoldersCount: number;
  allFilesCount: number;
  storageDriver: string;
  maxUploadMb: number;
}

interface AdminFileManagerClientProps {
  initialData: DirectoryInitialData;
}

function fmtDateShort(iso?: string): string {
  if (!iso) return '';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;
  return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function AdminFileManagerClient({ initialData }: AdminFileManagerClientProps) {
  const [currentPath, setCurrentPath] = useState<string>(initialData.currentPath || '/uploads');
  const [parentPath, setParentPath] = useState<string | null>(initialData.parentPath || null);
  const [folders, setFolders] = useState<UploadFolderRecord[]>(initialData.folders || []);
  const [files, setFiles] = useState<UploadFileRecord[]>(initialData.files || []);
  const [breadcrumb, setBreadcrumb] = useState(initialData.breadcrumb || [{ name: 'Root', path: '/uploads' }]);
  const [storageDriver, setStorageDriver] = useState(initialData.storageDriver || 'Persistent Volume Storage');
  const [maxUploadMb, setMaxUploadMb] = useState(initialData.maxUploadMb || MAX_IMAGE_SIZE_MB);

  const [searchQuery, setSearchQuery] = useState('');
  const [globalSearch, setGlobalSearch] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('name_asc');
  const [filterType, setFilterType] = useState<FilterOption>('all');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Inline quick folder create + modal create
  const [inlineFolderName, setInlineFolderName] = useState('');
  const [isCreatingInline, setIsCreatingInline] = useState(false);
  const [isFolderModalOpen, setIsFolderModalOpen] = useState(false);
  const [modalFolderName, setModalFolderName] = useState('');

  // Active 3-dot dropdown
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Drag & Drop & Multi-File Upload
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadVisibility, setUploadVisibility] = useState<'public' | 'private'>('public');
  const [autoRenameDuplicate, setAutoRenameDuplicate] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Preview modal
  const [previewFile, setPreviewFile] = useState<UploadFileRecord | null>(null);

  // Rename modal
  const [renameTarget, setRenameTarget] = useState<{ type: 'folder' | 'file'; id: string; name: string } | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [isRenaming, setIsRenaming] = useState(false);

  // Move / Copy modal
  const [transferTarget, setTransferTarget] = useState<{
    mode: 'move' | 'copy';
    type: 'folder' | 'file';
    id: string;
    name: string;
  } | null>(null);
  const [allFoldersList, setAllFoldersList] = useState<UploadFolderRecord[]>([]);
  const [selectedDestPath, setSelectedDestPath] = useState('/uploads');
  const [isTransferring, setIsTransferring] = useState(false);

  // Replace file modal
  const [replaceTarget, setReplaceTarget] = useState<UploadFileRecord | null>(null);
  const [replacePickedFile, setReplacePickedFile] = useState<File | null>(null);
  const [isReplacing, setIsReplacing] = useState(false);

  // Details modal
  const [detailsModal, setDetailsModal] = useState<{
    type: 'folder' | 'file';
    item: any;
    references?: AssetReferenceInfo[];
    folderStats?: { subfolderCount: number; fileCount: number; formattedSize: string; referencedFilesCount: number };
  } | null>(null);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<{
    type: 'folder' | 'file';
    id: string;
    name: string;
    requiresConfirmation?: boolean;
    blockedByReferences?: boolean;
    references?: AssetReferenceInfo[];
    warningText?: string;
  } | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Asset Migration / Sync Modal
  const [migrationModalOpen, setMigrationModalOpen] = useState(false);
  const [migrationReport, setMigrationReport] = useState<AssetMigrationReport | null>(null);
  const [isMigrating, setIsMigrating] = useState(false);
  const [isResolvingImages, setIsResolvingImages] = useState(false);

  const showToast = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  // Close 3-dot dropdown on outside click
  useEffect(() => {
    const closeMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-actions-menu="true"]')) {
        return;
      }
      setOpenMenuId(null);
    };
    document.addEventListener('click', closeMenu);
    return () => document.removeEventListener('click', closeMenu);
  }, []);

  const fetchDirectory = useCallback(
    async (
      targetPath: string,
      opts?: { search?: string; global?: boolean; sort?: SortOption; filter?: FilterOption }
    ) => {
      setIsLoading(true);
      setErrorMessage(null);
      const q = opts?.search !== undefined ? opts.search : searchQuery;
      const g = opts?.global !== undefined ? opts.global : globalSearch;
      const s = opts?.sort !== undefined ? opts.sort : sortBy;
      const f = opts?.filter !== undefined ? opts.filter : filterType;

      try {
        const url = `/api/admin/uploads?path=${encodeURIComponent(targetPath)}&search=${encodeURIComponent(q)}&globalSearch=${g ? '1' : '0'}&sortBy=${encodeURIComponent(s)}&filterType=${encodeURIComponent(f)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok || !data.success) {
          throw new Error(data.error || 'Failed to load directory');
        }
        setCurrentPath(data.currentPath || targetPath);
        setParentPath(data.parentPath || null);
        setFolders(data.folders || []);
        setFiles(data.files || []);
        setBreadcrumb(data.breadcrumb || [{ name: 'Root', path: '/uploads' }]);
        if (data.storageDriver) setStorageDriver(data.storageDriver);
        if (data.maxUploadMb) setMaxUploadMb(data.maxUploadMb);
      } catch (err: any) {
        setErrorMessage(err?.message || 'Error loading directory');
      } finally {
        setIsLoading(false);
      }
    },
    [searchQuery, globalSearch, sortBy, filterType]
  );

  // Refetch on search/sort/filter changes
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      fetchDirectory(currentPath);
    }, 220);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchQuery, globalSearch, sortBy, filterType]);

  const handleCreateFolderSubmit = async (nameInput: string, closeModal: boolean) => {
    const clean = nameInput.trim();
    if (!clean) return;
    setIsCreatingInline(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/admin/uploads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'create_folder',
          name: clean,
          parentPath: currentPath,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to create folder');
      }
      if (closeModal) {
        setModalFolderName('');
        setIsFolderModalOpen(false);
      } else {
        setInlineFolderName('');
      }
      showToast(`Folder "${data.folder.name}" created.`);
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error creating folder');
    } finally {
      setIsCreatingInline(false);
    }
  };

  const filterAndValidateSelectedFiles = (rawFiles: File[]): File[] => {
    const valid: File[] = [];
    const errors: string[] = [];
    for (const file of rawFiles) {
      const check = validateClientImageFile(file);
      if (check.valid) {
        valid.push(file);
      } else {
        errors.push(`${file.name}: ${check.error}`);
      }
    }
    if (errors.length > 0) {
      setErrorMessage(errors.slice(0, 2).join(' | '));
    } else {
      setErrorMessage(null);
    }
    return valid;
  };

  // Real binary upload via XHR for accurate progress bar
  const performUpload = (filesToUpload: File[]) => {
    const validated = filterAndValidateSelectedFiles(filesToUpload);
    if (validated.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);
    setErrorMessage(null);

    const formData = new FormData();
    formData.append('folderPath', currentPath);
    formData.append('visibility', uploadVisibility);
    formData.append('autoRenameDuplicate', autoRenameDuplicate ? 'true' : 'false');
    formData.append('mode', 'image');
    formData.append('imageOnly', 'true');
    validated.forEach((file) => formData.append('files', file));

    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/admin/uploads/upload', true);

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable) {
        setUploadProgress(Math.round((evt.loaded / evt.total) * 100));
      }
    };

    xhr.onload = async () => {
      setIsUploading(false);
      try {
        const data = JSON.parse(xhr.responseText || '{}');
        if (xhr.status >= 200 && xhr.status < 300 && data.success) {
          const count = data.files?.length || 1;
          setSelectedFiles([]);
          setIsUploadModalOpen(false);
          setUploadProgress(0);
          if (data.errors && data.errors.length > 0) {
            setErrorMessage(`${count} uploaded, ${data.errors.length} failed: ${data.errors[0].error}`);
          } else {
            showToast(`${count} file(s) uploaded to ${currentPath}.`);
          }
          await fetchDirectory(currentPath);
        } else {
          setErrorMessage(data.error || 'Upload failed');
        }
      } catch {
        setErrorMessage('Unexpected server response during upload.');
      }
    };

    xhr.onerror = () => {
      setIsUploading(false);
      setErrorMessage('Network error while uploading files.');
    };

    xhr.send(formData);
  };

  const handleDropFiles = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const dropped = Array.from(e.dataTransfer.files || []);
    if (dropped.length > 0) {
      const valid = filterAndValidateSelectedFiles(dropped);
      setSelectedFiles(valid);
      if (valid.length > 0) {
        setIsUploadModalOpen(true);
      }
    }
  };

  const handleRenameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!renameTarget || !renameValue.trim()) return;
    setIsRenaming(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/uploads/${encodeURIComponent(renameTarget.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'rename', newName: renameValue.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Rename failed');
      setRenameTarget(null);
      showToast('Renamed successfully.');
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Rename error');
    } finally {
      setIsRenaming(false);
    }
  };

  const openTransferModal = async (mode: 'move' | 'copy', type: 'folder' | 'file', id: string, name: string) => {
    setTransferTarget({ mode, type, id, name });
    setSelectedDestPath('/uploads');
    try {
      const res = await fetch('/api/admin/uploads?allFolders=1');
      const data = await res.json();
      if (data.success) setAllFoldersList(data.folders || []);
    } catch {}
  };

  const handleTransferSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferTarget) return;
    setIsTransferring(true);
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/uploads/${encodeURIComponent(transferTarget.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: transferTarget.mode, targetPath: selectedDestPath }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || `${transferTarget.mode} failed`);
      setTransferTarget(null);
      showToast(transferTarget.mode === 'move' ? 'Moved successfully.' : 'Copied successfully.');
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Transfer error');
    } finally {
      setIsTransferring(false);
    }
  };

  const handleReplaceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replaceTarget || !replacePickedFile) return;
    setIsReplacing(true);
    setErrorMessage(null);
    try {
      const fd = new FormData();
      fd.append('file', replacePickedFile);
      const res = await fetch(`/api/admin/uploads/${encodeURIComponent(replaceTarget.id)}`, {
        method: 'PUT',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Replace failed');
      setReplaceTarget(null);
      setReplacePickedFile(null);
      showToast('File replaced while preserving its existing URL.');
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Replace error');
    } finally {
      setIsReplacing(false);
    }
  };

  const openDetails = async (type: 'folder' | 'file', id: string) => {
    setErrorMessage(null);
    try {
      const res = await fetch(`/api/admin/uploads/${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Failed to fetch details');
      if (type === 'folder') {
        setDetailsModal({
          type: 'folder',
          item: data.folder,
          folderStats: {
            subfolderCount: data.subfolderCount,
            fileCount: data.fileCount,
            formattedSize: data.formattedSize,
            referencedFilesCount: data.referencedFilesCount,
          },
        });
      } else {
        setDetailsModal({
          type: 'file',
          item: data.file,
          references: data.references || [],
        });
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Could not load details');
    }
  };

  const initiateDelete = async (type: 'folder' | 'file', id: string, name: string) => {
    setErrorMessage(null);
    if (type === 'file') {
      try {
        const res = await fetch(`/api/admin/uploads/${encodeURIComponent(id)}`);
        const data = await res.json();
        const refs: AssetReferenceInfo[] = data.references || [];
        setDeleteTarget({
          type,
          id,
          name,
          blockedByReferences: refs.length > 0,
          references: refs,
          warningText:
            refs.length > 0
              ? `This file is referenced by ${refs.length} website record(s). Confirming Delete will physically remove it from its storage location and clean those references.`
              : undefined,
        });
        return;
      } catch {}
    } else {
      try {
        const res = await fetch(`/api/admin/uploads/${encodeURIComponent(id)}`);
        const data = await res.json();
        const hasContents = (data.subfolderCount || 0) + (data.fileCount || 0) > 0;
        const hasRefs = (data.referencedFilesCount || 0) > 0;
        setDeleteTarget({
          type,
          id,
          name,
          requiresConfirmation: hasContents,
          blockedByReferences: hasRefs,
          warningText: hasRefs
            ? `Contains ${data.referencedFilesCount} file(s) referenced by website pages. Confirming Delete will physically remove all files in this folder and clean those references.`
            : hasContents
            ? `Contains ${data.subfolderCount} subfolder(s) and ${data.fileCount} file(s). Confirm to permanently delete everything inside.`
            : undefined,
        });
        return;
      } catch {}
    }
    setDeleteTarget({ type, id, name });
  };

  const confirmDelete = async (force = false) => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setErrorMessage(null);
    try {
      const res = await fetch(
        `/api/admin/uploads/${encodeURIComponent(deleteTarget.id)}?force=${force ? '1' : '0'}`,
        { method: 'DELETE' }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        if ((data.requiresConfirmation || data.blockedByReferences || data.inUse) && !force) {
          setDeleteTarget({
            ...deleteTarget,
            requiresConfirmation: true,
            blockedByReferences: Boolean(data.blockedByReferences || data.inUse),
            references: data.references || deleteTarget.references,
            warningText: data.error,
          });
          setIsDeleting(false);
          return;
        }
        throw new Error(data.error || 'Delete failed');
      }
      setDeleteTarget(null);
      showToast(`"${deleteTarget.name}" deleted.`);
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Error deleting item');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleCopyUrl = (file: UploadFileRecord) => {
    const absUrl = file.publicUrl.startsWith('http')
      ? file.publicUrl
      : `${window.location.origin}${file.publicUrl}`;
    navigator.clipboard.writeText(absUrl);
    setCopiedId(file.id);
    setTimeout(() => setCopiedId(null), 2000);
    showToast(`Copied URL: ${file.publicUrl}`);
  };

  const runMigrationScan = async (dryRun: boolean) => {
    setIsMigrating(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/admin/uploads/migrate', {
        method: dryRun ? 'GET' : 'POST',
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Asset scan failed');
      setMigrationReport(data.report);
      if (!dryRun) {
        showToast(`Indexed ${data.report.newlyIndexedCount} existing physical asset(s).`);
        await fetchDirectory(currentPath);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'Migration check error');
    } finally {
      setIsMigrating(false);
    }
  };

  const handleResolveImages = async () => {
    setIsResolvingImages(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/admin/uploads/resolve', { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Resolve images failed');
      showToast(
        `Resolved images: indexed ${data.indexedCount || 0}, pruned ${data.prunedCount || 0} missing, cleared ${data.clearedBrokenRefs || 0} broken reference(s).`
      );
      await fetchDirectory(currentPath);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Resolve images error');
    } finally {
      setIsResolvingImages(false);
    }
  };

  const renderFileTypeIcon = (file: UploadFileRecord, large = false) => {
    const ext = (file.extension || '').toLowerCase();
    const mime = (file.mimeType || '').toLowerCase();
    const sizeClass = large ? 'w-10 h-10' : 'w-4 h-4';

    if (ext === 'pdf' || mime === 'application/pdf') {
      return <FileText className={`${sizeClass} text-red-500 shrink-0`} />;
    }
    if (mime.startsWith('video/') || ['mp4', 'webm', 'mov', 'm4v'].includes(ext)) {
      return <Film className={`${sizeClass} text-purple-600 shrink-0`} />;
    }
    if (['xls', 'xlsx', 'csv'].includes(ext)) {
      return <FileSpreadsheet className={`${sizeClass} text-emerald-600 shrink-0`} />;
    }
    if (['doc', 'docx', 'txt', 'rtf', 'ppt', 'pptx'].includes(ext)) {
      return <FileText className={`${sizeClass} text-blue-600 shrink-0`} />;
    }
    return <ImageIcon className={`${sizeClass} text-sky-600 shrink-0`} />;
  };

  const isPreviewableImage = (file: UploadFileRecord) => {
    const ext = (file.extension || '').toLowerCase();
    return file.mimeType?.startsWith('image/') || ['png', 'jpg', 'jpeg', 'webp', 'gif', 'svg', 'ico', 'avif'].includes(ext);
  };

  const isPdf = (file: UploadFileRecord) =>
    file.extension?.toLowerCase() === 'pdf' || file.mimeType === 'application/pdf';

  const isVideo = (file: UploadFileRecord) =>
    file.mimeType?.startsWith('video/') || ['mp4', 'webm', 'mov', 'm4v'].includes((file.extension || '').toLowerCase());

  const currentFolderTitle =
    currentPath === '/uploads'
      ? 'Root'
      : breadcrumb[breadcrumb.length - 1]?.name || 'Directory';

  return (
    <div
      className="w-full relative"
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsDraggingOver(false);
        }
      }}
      onDrop={handleDropFiles}
    >
      {/* Drag & Drop Full Area Indicator */}
      {isDraggingOver && (
        <div className="fixed inset-0 z-40 bg-blue-600/10 backdrop-blur-[1px] border-4 border-dashed border-[#2563EB] flex items-center justify-center pointer-events-none">
          <div className="bg-white px-6 py-4 rounded-xl shadow-xl border border-blue-200 text-center">
            <Upload className="w-8 h-8 text-[#2563EB] mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-900">Drop images to upload into {currentPath}</p>
            <p className="text-xs text-slate-500 mt-0.5">Images only (PNG, JPG, WebP, GIF, SVG, ICO, AVIF) up to 5 MB each</p>
          </div>
        </div>
      )}

      {/* Drive-style Header Bar matching Akash Technolabs reference */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 mb-4 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Left Title & Back */}
          <div className="flex items-center gap-3">
            {parentPath && (
              <button
                type="button"
                onClick={() => fetchDirectory(parentPath)}
                title="Back to parent folder"
                className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  {currentPath === '/uploads' ? 'Uploads Directory' : currentFolderTitle}
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Database className="w-3 h-3" />
                  {storageDriver}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Manage folders, images, PDFs, brochures & persistent media assets
              </p>
            </div>
          </div>

          {/* Center Drive Search Pill */}
          <div className="flex items-center gap-2 flex-1 max-w-lg">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search in your drive..."
                className="w-full text-xs sm:text-sm bg-slate-100 hover:bg-slate-100/80 focus:bg-white border border-slate-200 focus:border-[#2563EB] rounded-full pl-10 pr-8 py-2 text-slate-800 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => setGlobalSearch((v) => !v)}
              title="Toggle search across entire Uploads Directory vs current folder"
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                globalSearch
                  ? 'bg-blue-50 border-blue-300 text-[#2563EB]'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {globalSearch ? 'All Drive' : 'This Folder'}
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setIsFolderModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold rounded-full shadow-xs transition-colors cursor-pointer"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              <span>+ New</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedFiles([]);
                setIsUploadModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-full shadow-xs transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload File</span>
            </button>

            <button
              type="button"
              onClick={handleResolveImages}
              disabled={isResolvingImages}
              title="Resolve Images: index physical images, remove dead catalog rows, and clean broken references"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold rounded-full transition-colors cursor-pointer disabled:opacity-50"
            >
              {isResolvingImages ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              )}
              <span>Resolve Images</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMigrationModalOpen(true);
                runMigrationScan(true);
              }}
              title="Scan & Index Existing Website Assets"
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-medium rounded-full transition-colors cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5 text-[#2563EB]" />
              <span className="hidden xl:inline">Sync Assets</span>
            </button>

            <button
              type="button"
              onClick={() => fetchDirectory(currentPath)}
              title="Refresh Directory"
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full border border-slate-200 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#2563EB]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Breadcrumb Row */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs sm:text-sm overflow-x-auto">
          {breadcrumb.map((crumb, idx) => (
            <React.Fragment key={crumb.path}>
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
              <button
                type="button"
                onClick={() => fetchDirectory(crumb.path)}
                className={`px-1.5 py-0.5 rounded hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer ${
                  idx === breadcrumb.length - 1
                    ? 'font-bold text-[#1a73e8]'
                    : 'font-medium text-slate-600 hover:text-[#1a73e8]'
                }`}
              >
                {crumb.name}
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Inline Folder Quick-Create + Sort & Filter Row matching screenshot */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Quick Inline Folder Create */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCreateFolderSubmit(inlineFolderName, false);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inlineFolderName}
              onChange={(e) => setInlineFolderName(e.target.value)}
              placeholder="Folder Name"
              className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 w-44 sm:w-52 bg-white text-slate-800 focus:outline-none focus:border-[#1a73e8]"
            />
            <button
              type="submit"
              disabled={isCreatingInline || !inlineFolderName.trim()}
              className="px-3.5 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] disabled:opacity-50 text-white text-xs font-semibold rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              {isCreatingInline && <Loader2 className="w-3 h-3 animate-spin" />}
              <span>Create</span>
            </button>
          </form>

          {/* Sort & Filter Dropdowns */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800 text-xs font-medium focus:outline-none focus:border-[#1a73e8]"
              >
                <option value="name_asc">Name (A-Z)</option>
                <option value="name_desc">Name (Z-A)</option>
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="largest">Largest File First</option>
                <option value="smallest">Smallest File First</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-slate-500 font-medium">Filter:</span>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as FilterOption)}
                className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800 text-xs font-medium focus:outline-none focus:border-[#1a73e8]"
              >
                <option value="all">All Files</option>
                <option value="folders">Folders</option>
                <option value="images">Images</option>
                <option value="pdfs">PDFs</option>
                <option value="documents">Documents</option>
                <option value="videos">Videos</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Notifications */}
      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errorMessage}</span>
          </div>
          <button type="button" onClick={() => setErrorMessage(null)} className="text-red-500 hover:text-red-700 p-0.5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
          <button type="button" onClick={() => setSuccessMessage(null)} className="text-emerald-600 hover:text-emerald-800 p-0.5 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Folders Grid matching Akash Technolabs Blue Drive Icons */}
      {filterType === 'all' || filterType === 'folders' ? (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Folders ({folders.length})
            </h2>
            <span className="text-[11px] text-slate-400">Click folder card to open &bull; Click &#8942; for options</span>
          </div>

          {folders.length === 0 ? (
            <div className="p-6 bg-white border border-dashed border-slate-200 rounded-xl text-center text-xs text-slate-400">
              No subfolders found in this directory.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
              {folders.map((folder) => {
                const menuOpen = openMenuId === folder.id;
                return (
                  <div
                    key={folder.id}
                    onClick={() => fetchDirectory(folder.path)}
                    className={`group relative bg-white border border-slate-200 hover:border-[#4f8ef7] hover:shadow-md rounded-xl p-4 cursor-pointer transition-all flex flex-col justify-between min-h-[124px] ${
                      menuOpen ? 'z-40' : ''
                    }`}
                  >
                    {/* Blue Drive Folder Graphic */}
                    <div className="flex items-center justify-center pt-1 pb-3">
                      <Folder className="w-12 h-12 text-[#6ea8fe] fill-[#6ea8fe] group-hover:text-[#3b82f6] group-hover:fill-[#3b82f6] transition-colors" />
                    </div>

                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-xs font-semibold text-slate-800 truncate group-hover:text-[#1a73e8]" title={folder.name}>
                          {folder.name}
                        </h3>
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                          Folder &bull; {fmtDateShort(folder.updatedAt)}
                          {folder.itemCount !== undefined ? ` (${folder.itemCount})` : ''}
                        </p>
                      </div>

                      {/* Three-dot Menu Trigger */}
                      <div className="relative" data-actions-menu="true" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(menuOpen ? null : folder.id);
                          }}
                          className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                          title="Folder Actions"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {menuOpen && (
                          <div className="absolute right-0 top-7 w-40 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                fetchDirectory(folder.path);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-600" />
                              <span>Open</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setRenameTarget({ type: 'folder', id: folder.id, name: folder.name });
                                setRenameValue(folder.name);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                              <span>Rename</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openTransferModal('move', 'folder', folder.id, folder.name);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <FolderInput className="w-3.5 h-3.5 text-slate-500" />
                              <span>Move</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openTransferModal('copy', 'folder', folder.id, folder.name);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>Copy</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openDetails('folder', folder.id);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Info className="w-3.5 h-3.5 text-slate-500" />
                              <span>View Details</span>
                            </button>
                            <div className="my-1 border-t border-slate-100" />
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                initiateDelete('folder', folder.id, folder.name);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-red-50 flex items-center gap-2 text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : null}

      {/* Files Grid matching Akash Technolabs file card style */}
      {filterType !== 'folders' && (
        <div>
          <h2 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            Files ({files.length})
          </h2>

          {files.length === 0 ? (
            <div className="p-8 bg-white border border-dashed border-slate-200 rounded-xl text-center">
              <Upload className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-xs font-medium text-slate-500">
                No matching files in this folder.
              </p>
              <p className="text-[11px] text-slate-400 mt-1">
                Drag and drop files here or click &ldquo;Upload File&rdquo; to add assets.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
              {files.map((file) => {
                const menuOpen = openMenuId === file.id;
                const imgPreview = isPreviewableImage(file);
                return (
                  <div
                    key={file.id}
                    className={`group relative bg-white border border-slate-200 hover:border-[#4f8ef7] hover:shadow-md rounded-xl overflow-visible transition-all flex flex-col ${
                      menuOpen ? 'z-40' : ''
                    }`}
                  >
                    {/* Top Visual Thumbnail */}
                    <div
                      onClick={() => setPreviewFile(file)}
                      className="relative w-full h-32 bg-slate-50 rounded-t-xl flex items-center justify-center overflow-hidden cursor-pointer border-b border-slate-100"
                    >
                      {imgPreview ? (
                        <img
                          src={resolveImageUrl(file.publicUrl)}
                          alt={file.displayName}
                          className="w-full h-full object-contain p-1.5 group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-1.5">
                          {renderFileTypeIcon(file, true)}
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                            {file.extension || 'FILE'}
                          </span>
                        </div>
                      )}

                      {file.visibility === 'private' && (
                        <span
                          title="Private File (Admin Only)"
                          className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold inline-flex items-center gap-1"
                        >
                          <Lock className="w-2.5 h-2.5" />
                          <span>Private</span>
                        </span>
                      )}

                      <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <span className="px-2.5 py-1 rounded-full bg-white/90 text-slate-800 text-[11px] font-semibold inline-flex items-center gap-1 shadow-xs">
                          <Eye className="w-3.5 h-3.5" />
                          <span>Preview</span>
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Three-dot menu */}
                    <div className="p-3 flex items-start justify-between gap-1.5">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          {renderFileTypeIcon(file, false)}
                          <h4
                            className="text-xs font-semibold text-slate-800 truncate"
                            title={file.displayName}
                          >
                            {file.displayName}
                          </h4>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 truncate">
                          {file.formattedSize} &bull; {fmtDateShort(file.updatedAt)}
                        </p>
                      </div>

                      <div className="relative" data-actions-menu="true" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenMenuId(menuOpen ? null : file.id);
                          }}
                          className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                          title="File Actions"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {menuOpen && (
                          <div className="absolute right-0 bottom-7 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-50 py-1 text-xs">
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setPreviewFile(file);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-600" />
                              <span>Preview</span>
                            </button>
                            <a
                              href={`/api/admin/uploads/${encodeURIComponent(file.id)}?download=1`}
                              onClick={() => setOpenMenuId(null)}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5 text-slate-500" />
                              <span>Download</span>
                            </a>
                            {file.visibility === 'public' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  handleCopyUrl(file);
                                }}
                                className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5 text-slate-500" />
                                <span>{copiedId === file.id ? 'Copied URL!' : 'Copy URL'}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setRenameTarget({ type: 'file', id: file.id, name: file.displayName });
                                setRenameValue(file.displayName);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
                              <span>Rename</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openTransferModal('move', 'file', file.id, file.displayName);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <FolderInput className="w-3.5 h-3.5 text-slate-500" />
                              <span>Move</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openTransferModal('copy', 'file', file.id, file.displayName);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>Copy</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                setReplaceTarget(file);
                                setReplacePickedFile(null);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Replace className="w-3.5 h-3.5 text-slate-500" />
                              <span>Replace</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                openDetails('file', file.id);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-slate-50 flex items-center gap-2 text-slate-700 cursor-pointer"
                            >
                              <Info className="w-3.5 h-3.5 text-slate-500" />
                              <span>View Details</span>
                            </button>
                            <div className="my-1 border-t border-slate-100" />
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                initiateDelete('file', file.id, file.displayName);
                              }}
                              className="w-full px-3 py-1.5 text-left hover:bg-red-50 flex items-center gap-2 text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* New Folder Modal */}
      {isFolderModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Create New Folder</h3>
              <button type="button" onClick={() => setIsFolderModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCreateFolderSubmit(modalFolderName, true);
              }}
            >
              <label className="block text-xs font-medium text-slate-700 mb-1">Folder Name</label>
              <input
                type="text"
                value={modalFolderName}
                onChange={(e) => setModalFolderName(e.target.value)}
                placeholder="e.g. banners or case-studies"
                className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-900 focus:outline-none focus:border-[#1a73e8]"
                autoFocus
                required
              />
              <p className="text-[11px] text-slate-400 mt-1.5">
                Parent: <code>{currentPath}</code>
              </p>
              <div className="flex justify-end gap-2 mt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setIsFolderModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreatingInline || !modalFolderName.trim()}
                  className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isCreatingInline && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Create</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Multi-File Binary Upload Modal */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Upload Persistent Files</h3>
              <button type="button" onClick={() => setIsUploadModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-slate-300 hover:border-[#1a73e8] bg-slate-50 hover:bg-blue-50/30 rounded-xl p-6 text-center cursor-pointer transition-colors"
            >
              <Upload className="w-8 h-8 text-[#1a73e8] mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-800">Click to choose images or drag & drop here</p>
              <p className="text-[11px] text-slate-400 mt-1">
                Images only (PNG, JPG, WebP, GIF, SVG, ICO, AVIF) &bull; Max 5 MB each
              </p>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                accept={ALLOWED_IMAGE_ACCEPT}
                onChange={(e) => {
                  const list = Array.from(e.target.files || []);
                  if (list.length > 0) {
                    setSelectedFiles(filterAndValidateSelectedFiles(list));
                  }
                  e.target.value = '';
                }}
              />
            </div>

            {selectedFiles.length > 0 && (
              <div className="mt-3 max-h-36 overflow-y-auto border border-slate-200 rounded-lg divide-y divide-slate-100">
                {selectedFiles.map((f, idx) => (
                  <div key={`${f.name}-${idx}`} className="px-3 py-2 flex items-center justify-between text-xs">
                    <span className="truncate font-medium text-slate-700">{f.name}</span>
                    <span className="text-slate-400 shrink-0 ml-2">{Math.round(f.size / 1024)} KB</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Visibility</label>
                <select
                  value={uploadVisibility}
                  onChange={(e) => setUploadVisibility(e.target.value as 'public' | 'private')}
                  className="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 bg-white text-slate-800"
                >
                  <option value="public">Public Website Asset</option>
                  <option value="private">Private (Admin Authorized Only)</option>
                </select>
              </div>
              <div className="flex items-end pb-1">
                <label className="inline-flex items-center gap-2 cursor-pointer text-slate-700">
                  <input
                    type="checkbox"
                    checked={autoRenameDuplicate}
                    onChange={(e) => setAutoRenameDuplicate(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>Auto-rename duplicates</span>
                </label>
              </div>
            </div>

            {isUploading && (
              <div className="mt-3">
                <div className="flex justify-between text-[11px] font-medium text-slate-600 mb-1">
                  <span>Uploading to {storageDriver}...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1a73e8] transition-all duration-150"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500">
                Target: <code>{currentPath}</code>
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isUploading || selectedFiles.length === 0}
                  onClick={() => performUpload(selectedFiles)}
                  className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] disabled:opacity-50 text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isUploading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Upload ({selectedFiles.length})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preview Modal (Images, PDFs, Videos, Docs) */}
      {previewFile && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl">
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 truncate">{previewFile.displayName}</h3>
                <span className="text-xs text-slate-500 truncate block">{previewFile.publicUrl}</span>
              </div>
              <button type="button" onClick={() => setPreviewFile(null)} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 bg-slate-900 flex items-center justify-center min-h-[300px] max-h-[65vh] overflow-hidden">
              {isPreviewableImage(previewFile) ? (
                <img
                  src={previewFile.publicUrl}
                  alt={previewFile.displayName}
                  className="max-h-[58vh] max-w-full object-contain rounded"
                />
              ) : isPdf(previewFile) ? (
                <iframe
                  src={previewFile.publicUrl}
                  title={previewFile.displayName}
                  className="w-full h-[58vh] bg-white rounded"
                />
              ) : isVideo(previewFile) ? (
                <video src={previewFile.publicUrl} controls className="max-h-[58vh] max-w-full rounded" />
              ) : (
                <div className="text-center text-white space-y-3 py-8">
                  {renderFileTypeIcon(previewFile, true)}
                  <p className="text-sm font-semibold">{previewFile.displayName}</p>
                  <p className="text-xs text-slate-300">Inline browser preview is unavailable for this document format.</p>
                  <a
                    href={`/api/admin/uploads/${encodeURIComponent(previewFile.id)}?download=1`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1a73e8] hover:bg-[#1557b0] rounded-lg text-xs font-semibold"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download File</span>
                  </a>
                </div>
              )}
            </div>
            <div className="px-4 py-3 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>
                {previewFile.mimeType} &bull; <strong>{previewFile.formattedSize}</strong> &bull; Modified{' '}
                <strong>{fmtDateShort(previewFile.updatedAt)}</strong>
              </span>
              <div className="flex items-center gap-2">
                {previewFile.visibility === 'public' && (
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(previewFile)}
                    className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-100 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy URL</span>
                  </button>
                )}
                <a
                  href={`/api/admin/uploads/${encodeURIComponent(previewFile.id)}?download=1`}
                  className="px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-100 inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewFile(null)}
                  className="px-3.5 py-1.5 bg-slate-200 hover:bg-slate-300 rounded-lg text-slate-800 font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rename Modal */}
      {renameTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-900 mb-3">
              Rename {renameTarget.type === 'folder' ? 'Folder' : 'File'}
            </h3>
            <form onSubmit={handleRenameSubmit}>
              <input
                type="text"
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 text-slate-900 focus:outline-none focus:border-[#1a73e8]"
                autoFocus
                required
              />
              <div className="flex justify-end gap-2 mt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setRenameTarget(null)}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isRenaming || !renameValue.trim()}
                  className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isRenaming && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Move / Copy Modal */}
      {transferTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-900 mb-1 capitalize">
              {transferTarget.mode} {transferTarget.type}: &ldquo;{transferTarget.name}&rdquo;
            </h3>
            <p className="text-xs text-slate-500 mb-3">Select the destination folder:</p>
            <form onSubmit={handleTransferSubmit}>
              <select
                value={selectedDestPath}
                onChange={(e) => setSelectedDestPath(e.target.value)}
                className="w-full text-xs border border-slate-300 rounded-lg px-3 py-2 bg-white text-slate-800 focus:outline-none focus:border-[#1a73e8]"
              >
                {transferTarget.type === 'folder' && <option value="/uploads">/uploads (Root)</option>}
                {allFoldersList.map((fld) => (
                  <option key={fld.id} value={fld.path}>
                    {fld.path}
                  </option>
                ))}
              </select>
              <div className="flex justify-end gap-2 mt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setTransferTarget(null)}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isTransferring}
                  className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-lg font-semibold inline-flex items-center gap-1.5 capitalize cursor-pointer"
                >
                  {isTransferring && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{transferTarget.mode}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Replace File Modal */}
      {replaceTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Replace File Content</h3>
            <p className="text-xs text-slate-500 mb-3">
              Replaces <strong>{replaceTarget.displayName}</strong> while keeping its URL{' '}
              <code>{replaceTarget.publicUrl}</code> intact.
            </p>
            <form onSubmit={handleReplaceSubmit}>
              <input
                type="file"
                required
                accept={ALLOWED_IMAGE_ACCEPT}
                onChange={(e) => {
                  const picked = e.target.files?.[0] || null;
                  if (picked) {
                    const check = validateClientImageFile(picked);
                    if (!check.valid) {
                      setErrorMessage(check.error || 'Invalid image file.');
                      e.target.value = '';
                      setReplacePickedFile(null);
                      return;
                    }
                    setErrorMessage(null);
                  }
                  setReplacePickedFile(picked);
                }}
                className="w-full text-xs border border-slate-300 rounded-lg p-2"
              />
              <div className="flex justify-end gap-2 mt-4 text-xs">
                <button
                  type="button"
                  onClick={() => setReplaceTarget(null)}
                  className="px-3 py-1.5 border border-slate-300 rounded-lg text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isReplacing || !replacePickedFile}
                  className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isReplacing && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Replace File</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {detailsModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">
                {detailsModal.type === 'folder' ? 'Folder Details' : 'File Details'}
              </h3>
              <button type="button" onClick={() => setDetailsModal(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {detailsModal.type === 'folder' ? (
              <div className="space-y-2 text-xs text-slate-700">
                <div><span className="text-slate-400">Name:</span> <strong>{detailsModal.item.name}</strong></div>
                <div><span className="text-slate-400">Path:</span> <code>{detailsModal.item.path}</code></div>
                <div><span className="text-slate-400">Subfolders:</span> {detailsModal.folderStats?.subfolderCount}</div>
                <div><span className="text-slate-400">Files:</span> {detailsModal.folderStats?.fileCount}</div>
                <div><span className="text-slate-400">Total Size:</span> {detailsModal.folderStats?.formattedSize}</div>
                <div><span className="text-slate-400">Active Website References:</span> {detailsModal.folderStats?.referencedFilesCount}</div>
                <div><span className="text-slate-400">Modified:</span> {fmtDateShort(detailsModal.item.updatedAt)}</div>
              </div>
            ) : (
              <div className="space-y-2 text-xs text-slate-700">
                <div><span className="text-slate-400">ID:</span> <code>{detailsModal.item.id}</code></div>
                <div><span className="text-slate-400">Display Name:</span> <strong>{detailsModal.item.displayName}</strong></div>
                <div><span className="text-slate-400">Original Name:</span> {detailsModal.item.originalFilename}</div>
                <div><span className="text-slate-400">MIME Type:</span> {detailsModal.item.mimeType}</div>
                <div><span className="text-slate-400">Size:</span> {detailsModal.item.formattedSize}</div>
                <div className="flex items-center gap-1">
                  <span className="text-slate-400">Visibility:</span>
                  {detailsModal.item.visibility === 'private' ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-700"><Lock className="w-3 h-3" /> Private</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-700"><Globe className="w-3 h-3" /> Public</span>
                  )}
                </div>
                <div><span className="text-slate-400">Public URL:</span> <code className="break-all">{detailsModal.item.publicUrl}</code></div>
                <div><span className="text-slate-400">Storage Driver:</span> {detailsModal.item.storageDriver}</div>
                <div><span className="text-slate-400">Created:</span> {fmtDateShort(detailsModal.item.createdAt)}</div>
                <div><span className="text-slate-400">Modified:</span> {fmtDateShort(detailsModal.item.updatedAt)}</div>
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-slate-500 font-semibold block mb-1">
                    Website References ({detailsModal.references?.length || 0}):
                  </span>
                  {detailsModal.references && detailsModal.references.length > 0 ? (
                    <ul className="space-y-1 max-h-28 overflow-y-auto">
                      {detailsModal.references.map((r, i) => (
                        <li key={i} className="text-[11px] bg-slate-50 px-2 py-1 rounded">
                          <strong>{r.module}:</strong> {r.recordTitle} ({r.field})
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-[11px] text-slate-400">Not linked in scanned website modules.</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl">
            <h3 className="text-base font-bold text-slate-900 mb-2">Confirm Delete</h3>
            <p className="text-xs text-slate-600 mb-3">
              Are you sure you want to delete {deleteTarget.type}{' '}
              <strong>&ldquo;{deleteTarget.name}&rdquo;</strong>?
            </p>
            {deleteTarget.warningText && (
              <div className="mb-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                {deleteTarget.warningText}
              </div>
            )}
            {deleteTarget.references && deleteTarget.references.length > 0 && (
              <ul className="mb-3 max-h-28 overflow-y-auto space-y-1 text-[11px] text-slate-700">
                {deleteTarget.references.map((ref, idx) => (
                  <li key={idx} className="bg-slate-100 px-2 py-1 rounded">
                    <strong>{ref.module}:</strong> {ref.recordTitle}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-end gap-2 text-xs">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={() =>
                  confirmDelete(Boolean(deleteTarget.requiresConfirmation || deleteTarget.blockedByReferences))
                }
                className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                {isDeleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>
                  {deleteTarget.blockedByReferences
                    ? 'Delete & Clean References'
                    : deleteTarget.requiresConfirmation
                    ? 'Delete Everything'
                    : 'Delete Permanently'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Existing Assets Indexing / Migration Modal */}
      {migrationModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-xl w-full p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900">Existing Website Assets Indexer</h3>
              <button type="button" onClick={() => setMigrationModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {isMigrating && !migrationReport ? (
              <div className="py-8 text-center text-xs text-slate-500">
                <Loader2 className="w-6 h-6 animate-spin text-[#1a73e8] mx-auto mb-2" />
                Scanning existing assets and database references...
              </div>
            ) : migrationReport ? (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block">Physical Files</span>
                    <strong className="text-base text-slate-900">{migrationReport.physicalFilesScanned}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 block">Already Indexed</span>
                    <strong className="text-base text-slate-900">{migrationReport.alreadyIndexedCount}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-50 border border-blue-200">
                    <span className="text-blue-700 block">
                      {migrationReport.dryRun ? 'Ready to Index' : 'Newly Indexed'}
                    </span>
                    <strong className="text-base text-blue-900">{migrationReport.newlyIndexedCount}</strong>
                  </div>
                </div>

                {migrationReport.missingReferencedFiles.length > 0 && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200">
                    <p className="font-bold text-amber-900 mb-1">
                      Missing Source Files Referenced in Stores ({migrationReport.missingReferencedFiles.length}):
                    </p>
                    <ul className="max-h-28 overflow-y-auto space-y-1 text-[11px] text-amber-800">
                      {migrationReport.missingReferencedFiles.map((m, i) => (
                        <li key={i}>
                          <code>{m.url}</code> (referenced in {m.source})
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setMigrationModalOpen(false)}
                    className="px-3.5 py-1.5 border border-slate-300 rounded-lg text-slate-700 cursor-pointer"
                  >
                    Close
                  </button>
                  {migrationReport.dryRun && migrationReport.newlyIndexedCount > 0 && (
                    <button
                      type="button"
                      disabled={isMigrating}
                      onClick={() => runMigrationScan(false)}
                      className="px-4 py-1.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded-lg font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isMigrating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                      <span>Index {migrationReport.newlyIndexedCount} Assets Now</span>
                    </button>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
