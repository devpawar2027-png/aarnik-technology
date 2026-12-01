'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Images,
} from 'lucide-react';
import { AdminPortfolioProject, PortfolioImageItem } from '@/lib/management-service';

interface AdminPortfolioImagesClientProps {
  project: AdminPortfolioProject;
}

export default function AdminPortfolioImagesClient({
  project,
}: AdminPortfolioImagesClientProps) {
  const [images, setImages] = useState<PortfolioImageItem[]>(project.images || []);
  const [newImageUrl, setNewImageUrl] = useState<string>('');
  const [newImageTitle, setNewImageTitle] = useState<string>('');
  const [newImageSeq, setNewImageSeq] = useState<number>(images.length + 1);

  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl.trim()) {
      setErrorMessage('Image URL is required');
      return;
    }

    setIsAdding(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const res = await fetch(`/api/admin/portfolio/${project.id}/images`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: newImageUrl.trim(),
          title: newImageTitle.trim() || `Gallery Image ${images.length + 1}`,
          sequence: Number(newImageSeq) || images.length + 1,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to add image');
      }

      setImages(data.images || [...images, data.image]);
      setNewImageUrl('');
      setNewImageTitle('');
      setNewImageSeq(images.length + 2);
      setSuccessMessage('Image added successfully!');
    } catch (err: any) {
      setErrorMessage(err.message || 'Error adding image');
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteImage = async (imageId: number) => {
    if (!confirm('Are you sure you want to remove this image from the gallery?')) return;

    setDeletingId(imageId);
    setErrorMessage(null);

    try {
      const res = await fetch(`/api/admin/portfolio/${project.id}/images?imageId=${imageId}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to delete image');
      }

      setImages((prev) => prev.filter((img) => img.id !== imageId));
      setSuccessMessage('Image removed.');
    } catch (err: any) {
      setErrorMessage(err.message || 'Error deleting image');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-[#f4f6f9] min-h-screen p-4 sm:p-6 text-slate-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
            <Link href="/admin" className="hover:underline">Admin</Link>
            <span>/</span>
            <Link href="/admin/portfolio" className="hover:underline">Portfolio</Link>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{project.title} Gallery</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Images className="w-6 h-6 text-[#007bff]" />
            <span>{project.title} ({images.length} Images)</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage high-resolution screenshots, showcase mockups, and preview slides.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/portfolio"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded shadow-sm transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio List</span>
          </Link>
          <Link
            href={`/admin/portfolio/${project.id}/edit`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#007bff] hover:bg-[#0069d9] text-white text-xs font-semibold rounded shadow-sm transition-colors"
          >
            <span>Edit Project Details</span>
          </Link>
        </div>
      </div>

      {errorMessage && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Add New Image Card */}
      <div className="bg-white rounded border border-slate-200 shadow-sm p-4 mb-6">
        <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3">
          Upload / Link New Image to Gallery
        </h2>
        <form onSubmit={handleAddImage} className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
          <div className="sm:col-span-6">
            <label className="block font-semibold text-slate-700 mb-1">
              Image URL <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              required
              placeholder="https://images.unsplash.com/... or relative URL"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="sm:col-span-4">
            <label className="block font-semibold text-slate-700 mb-1">Caption / Title</label>
            <input
              type="text"
              placeholder="e.g. Dashboard View, Checkout Modal"
              value={newImageTitle}
              onChange={(e) => setNewImageTitle(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold text-slate-700 mb-1">Sequence</label>
            <input
              type="number"
              value={newImageSeq}
              onChange={(e) => setNewImageSeq(Number(e.target.value))}
              className="w-full border border-slate-300 rounded px-3 py-1.5 focus:outline-none focus:border-blue-500 text-center"
            />
          </div>

          <div className="sm:col-span-12 flex justify-end">
            <button
              type="submit"
              disabled={isAdding}
              className="px-4 py-2 bg-[#28a745] hover:bg-[#218838] text-white text-xs font-semibold rounded flex items-center gap-1.5 shadow-sm disabled:opacity-50"
            >
              {isAdding ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
              <span>Add Image to Gallery</span>
            </button>
          </div>
        </form>
      </div>

      {/* Gallery Grid */}
      <div className="bg-white rounded border border-slate-200 shadow-sm p-4">
        <h2 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4">
          Current Gallery Images ({images.length})
        </h2>

        {images.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs">
            No images in this gallery yet. Use the form above to add screenshots.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img) => (
              <div
                key={img.id}
                className="group relative border border-slate-200 rounded overflow-hidden bg-slate-50 flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="relative h-44 w-full bg-slate-200">
                  <Image
                    src={img.url}
                    alt={img.title || 'Project image'}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                    #{img.sequence || 1}
                  </div>
                </div>

                <div className="p-2.5 flex items-center justify-between text-xs bg-white border-t border-slate-100 flex-1">
                  <span className="font-semibold text-slate-800 truncate" title={img.title}>
                    {img.title || 'Untitled Image'}
                  </span>
                  <button
                    onClick={() => handleDeleteImage(img.id)}
                    disabled={deletingId === img.id}
                    className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                    title="Delete Image"
                  >
                    {deletingId === img.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-red-500" />
                    ) : (
                      <Trash2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
