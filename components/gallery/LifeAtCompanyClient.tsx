'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Home,
  ChevronRight,
  Camera,
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  Maximize2,
} from 'lucide-react';
import type { AdminGalleryCategory, AdminGalleryItem } from '@/lib/management-types';

interface LifeAtCompanyClientProps {
  categories: AdminGalleryCategory[];
  photos: AdminGalleryItem[];
}

export default function LifeAtCompanyClient({ categories, photos }: LifeAtCompanyClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = photos.filter((photo) => {
    if (photo.status === 'Inactive') return false;
    if (selectedCategory === 'all') return true;
    return (
      photo.categoryName?.toLowerCase() === selectedCategory.toLowerCase() ||
      String(photo.categoryId) === selectedCategory
    );
  });

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev! === 0 ? filteredPhotos.length - 1 : prev! - 1
      );
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((prev) =>
        prev! === filteredPhotos.length - 1 ? 0 : prev! + 1
      );
    }
  };

  const currentPhoto =
    activeLightboxIndex !== null ? filteredPhotos[activeLightboxIndex] : null;

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Page Header & Breadcrumb */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">Life at Aarnik Technology</span>
          </nav>

          <div className="space-y-3">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-blue-50 text-[#0B3D91] text-xs font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>Campus & Culture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#0B3D91] tracking-tight leading-tight">
              Life at Aarnik Technology
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Moments, celebrations, tech hackathons, festival gatherings, and collaborative engineering excellence inside our development facilities.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Category Filter Tabs */}
      <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2.5 pb-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0B3D91] text-white shadow-md'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            All Photos ({photos.length})
          </button>

          {categories.map((cat) => {
            const isActive =
              selectedCategory.toLowerCase() === cat.name.toLowerCase() ||
              selectedCategory === String(cat.id);
            const count = photos.filter(
              (p) =>
                p.categoryName?.toLowerCase() === cat.name.toLowerCase() ||
                p.categoryId === cat.id
            ).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0B3D91] text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {cat.name} ({count})
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Photo Gallery Grid */}
      <section className="pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => openLightbox(index)}
                className="group relative bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-slate-300 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={photo.fileUrl}
                    alt={photo.altText || photo.caption || 'Aarnik Culture'}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 truncate">
                    {photo.caption || 'Celebration'}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0B3D91] shrink-0">
                    {photo.categoryName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
            <Camera className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No photos found in this category</h3>
            <p className="text-xs text-slate-500">
              New photos are being added. Check back shortly or view all photos.
            </p>
          </div>
        )}
      </section>

      {/* 4. Lightbox Modal */}
      {currentPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 select-none"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev button */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          {/* Next button */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
            aria-label="Next"
          >
            <ChevronRightIcon className="w-7 h-7" />
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full h-[70vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full">
              <Image
                src={currentPhoto.fileUrl}
                alt={currentPhoto.caption || 'Gallery photo'}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Caption */}
            <div className="w-full text-center pt-3 text-white">
              <h4 className="text-sm font-bold">{currentPhoto.caption}</h4>
              <span className="text-xs text-slate-300">
                {currentPhoto.categoryName} • Photo {activeLightboxIndex! + 1} of {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
