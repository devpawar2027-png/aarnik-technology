'use client';

import React, { useState, useEffect } from 'react';
import { Folder, Image as ImageIcon, Search, X, Loader2, ChevronRight, Check } from 'lucide-react';
import type { UploadFileRecord, UploadFolderRecord } from '@/lib/uploads-service';

interface MediaPickerModalProps {
  isOpen: boolean;
  initialPath?: string;
  onClose: () => void;
  onSelect: (publicUrl: string, file: UploadFileRecord) => void;
}

export default function MediaPickerModal({
  isOpen,
  initialPath = '/uploads',
  onClose,
  onSelect,
}: MediaPickerModalProps) {
  const [currentPath, setCurrentPath] = useState(initialPath);
  const [folders, setFolders] = useState<UploadFolderRecord[]>([]);
  const [files, setFiles] = useState<UploadFileRecord[]>([]);
  const [breadcrumb, setBreadcrumb] = useState<Array<{ name: string; path: string }>>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const load = async (targetPath: string, q = search) => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/admin/uploads?path=${encodeURIComponent(targetPath)}&search=${encodeURIComponent(q)}&filterType=images&globalSearch=${q ? '1' : '0'}`
      );
      const data = await res.json();
      if (data.success) {
        setCurrentPath(data.currentPath);
        setFolders(data.folders || []);
        setFiles(data.files || []);
        setBreadcrumb(data.breadcrumb || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      load(initialPath, '');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialPath]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#1a73e8]" />
            <h3 className="text-sm font-bold text-slate-900">Select Asset from Uploads Directory</h3>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs overflow-x-auto">
            {breadcrumb.map((b, i) => (
              <React.Fragment key={b.path}>
                {i > 0 && <ChevronRight className="w-3 h-3 text-slate-400 shrink-0" />}
                <button
                  type="button"
                  onClick={() => load(b.path)}
                  className="px-1.5 py-0.5 rounded hover:bg-blue-50 font-medium text-slate-700 hover:text-[#1a73e8] whitespace-nowrap cursor-pointer"
                >
                  {b.name}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                load(currentPath, e.target.value);
              }}
              placeholder="Search images..."
              className="w-full text-xs border border-slate-300 rounded-lg pl-8 pr-2.5 py-1.5 focus:outline-none focus:border-[#1a73e8]"
            />
          </div>
        </div>

        <div className="p-4 overflow-y-auto flex-1 space-y-4">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#1a73e8] mx-auto mb-2" />
              Loading media library...
            </div>
          ) : (
            <>
              {folders.length > 0 && !search && (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {folders.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => load(f.path)}
                      className="p-2.5 border border-slate-200 hover:border-[#1a73e8] rounded-lg text-left flex items-center gap-2 bg-white hover:bg-blue-50/40 cursor-pointer"
                    >
                      <Folder className="w-5 h-5 text-[#6ea8fe] fill-[#6ea8fe] shrink-0" />
                      <span className="text-xs font-medium text-slate-800 truncate">{f.name}</span>
                    </button>
                  ))}
                </div>
              )}

              {files.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  No images in this directory.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {files
                    .filter((f) => f.visibility === 'public')
                    .map((file) => (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => {
                          onSelect(file.publicUrl, file);
                          onClose();
                        }}
                        className="group border border-slate-200 hover:border-[#1a73e8] rounded-lg overflow-hidden bg-white text-left transition-all cursor-pointer"
                      >
                        <div className="h-24 bg-slate-50 flex items-center justify-center overflow-hidden relative">
                          <img
                            src={file.publicUrl}
                            alt={file.displayName}
                            className="w-full h-full object-contain p-1"
                          />
                          <span className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 bg-[#1a73e8] text-white rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                        </div>
                        <div className="p-2">
                          <p className="text-[11px] font-medium text-slate-800 truncate">{file.displayName}</p>
                          <p className="text-[10px] text-slate-400">{file.formattedSize}</p>
                        </div>
                      </button>
                    ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
