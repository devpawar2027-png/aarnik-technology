'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  ChevronLeft,
  Home,
  GraduationCap,
  Sparkles,
  Loader2,
  AlertCircle
} from 'lucide-react';
import type { InternshipCategoryData, InternshipData } from '@/lib/types';
import InternshipProgramCard from './InternshipProgramCard';

interface InternshipListingClientProps {
  initialCategories: InternshipCategoryData[];
  initialInternships: InternshipData[];
  totalCount: number;
  initialPage: number;
  pageSize: number;
  initialTotalPages: number;
  initialFilters?: {
    search?: string;
    category?: string;
  };
}

export default function InternshipListingClient({
  initialInternships,
  totalCount,
  initialPage = 1,
  pageSize = 16,
  initialTotalPages = 1,
}: InternshipListingClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const listingContainerRef = useRef<HTMLDivElement>(null);

  // Active state
  const [internships, setInternships] = useState<InternshipData[]>(initialInternships);
  const [totalRecords, setTotalRecords] = useState<number>(totalCount);
  const [totalPages, setTotalPages] = useState<number>(initialTotalPages);
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [loading, setLoading] = useState<boolean>(false);

  // Sync state if props change (e.g. from SSR)
  useEffect(() => {
    setInternships(initialInternships);
    setTotalRecords(totalCount);
    setTotalPages(initialTotalPages);
    setCurrentPage(initialPage);
  }, [initialInternships, totalCount, initialTotalPages, initialPage]);

  // Execute API Fetch for pagination
  const fetchPage = useCallback(
    async (page: number, updateHistory = true) => {
      setLoading(true);

      const params = new URLSearchParams();
      if (page > 1) params.set('page', String(page));
      params.set('limit', String(pageSize));

      const qs = params.toString();
      const apiUrl = qs ? `/api/internships?${qs}` : '/api/internships';

      if (updateHistory) {
        const nextUrl = qs ? `${pathname}?${qs}` : pathname;
        router.push(nextUrl, { scroll: false });
      }

      try {
        const res = await fetch(apiUrl);
        const json = await res.json();
        if (json.success && Array.isArray(json.data)) {
          setInternships(json.data);
          setTotalRecords(json.pagination.totalRecords);
          setTotalPages(json.pagination.totalPages);
          setCurrentPage(json.pagination.currentPage);
        }
      } catch (err) {
        console.error('Error fetching paginated internships:', err);
      } finally {
        setLoading(false);
      }
    },
    [pathname, router, pageSize]
  );

  // Browser Back/Forward navigation support
  useEffect(() => {
    const pageFromUrl = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);
    if (pageFromUrl !== currentPage) {
      setCurrentPage(pageFromUrl);
      fetchPage(pageFromUrl, false);
    }
  }, [searchParams, currentPage, fetchPage]);

  // Handle Page Navigation Click
  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage || loading) return;

    fetchPage(newPage);

    if (listingContainerRef.current) {
      listingContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Generate pagination buttons sequence
  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | string)[] = [];
    if (currentPage <= 3) {
      pages.push(1, 2, 3, 4, '...', totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
    }
    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Page Header & Breadcrumbs matching Akash Technolabs reference */}
      <section className="bg-gradient-to-b from-[#f0f4f9] via-[#f8fafc] to-[#f8fafc] py-10 lg:py-14 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-3" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#DC2626] font-bold">Internship List</span>
          </nav>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-[40px] font-extrabold text-[#0B3D91] tracking-tight leading-tight">
              Internship List
            </h1>

            <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
              Launch your career with hands-on live industrial project training, senior developer mentorship, and industry-recognized credentials at Aarnik Technology.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main 4-Column Internship Program Grid Container */}
      <section className="py-10 lg:py-14" ref={listingContainerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            /* Compact 4-Column Skeleton Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={`skeleton-${i}`}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-pulse flex flex-col justify-between h-[270px]"
                >
                  <div className="aspect-[16/9] w-full bg-slate-200" />
                  <div className="p-4 space-y-2 flex-1">
                    <div className="h-4 bg-slate-200 rounded w-4/5" />
                    <div className="h-4 bg-slate-200 rounded w-3/5" />
                  </div>
                  <div className="p-4 pt-0">
                    <div className="w-full h-px bg-slate-100 my-3" />
                    <div className="flex items-center justify-between">
                      <div className="h-3.5 bg-slate-200 rounded w-24" />
                      <div className="w-8 h-8 rounded-full bg-slate-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : internships.length > 0 ? (
            /* Active 4-Column Compact Program Cards matching reference */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {internships.map((internship) => (
                <InternshipProgramCard
                  key={internship.id ? `intern-${internship.id}` : internship.slug}
                  internship={internship}
                />
              ))}
            </div>
          ) : (
            /* Clean Empty State */
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-md mx-auto space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-[#0B3D91] mx-auto flex items-center justify-center">
                <GraduationCap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No Open Internships Available</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                New internship programs are being prepared. Please check back shortly or contact our admissions desk for upcoming batches.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#0B3D91] text-white rounded-xl text-xs font-bold shadow-sm hover:bg-[#082965] transition-all"
              >
                Inquire With Admissions
              </Link>
            </div>
          )}

          {/* 3. Pagination Controls (Only displayed when records exceed page size) */}
          {totalPages > 1 && (
            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col items-center space-y-4 select-none">
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                {/* Previous Button */}
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage <= 1 || loading}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-all inline-flex items-center ${
                    currentPage <= 1
                      ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0B3D91] cursor-pointer shadow-xs'
                  }`}
                >
                  <ChevronLeft className="w-3.5 h-3.5 mr-1" />
                  <span>Previous</span>
                </button>

                {/* Number Buttons */}
                {pageNumbers.map((p, idx) => {
                  if (p === '...') {
                    return (
                      <span key={`ellipsis-${idx}`} className="px-2 py-1 text-slate-400 text-xs">
                        ...
                      </span>
                    );
                  }
                  const isCurrent = p === currentPage;
                  return (
                    <button
                      key={`page-${p}`}
                      type="button"
                      onClick={() => handlePageChange(p as number)}
                      disabled={loading}
                      className={`min-w-[36px] h-9 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#DC2626] text-white shadow-sm border border-[#DC2626]'
                          : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 hover:text-[#0B3D91]'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}

                {/* Next Button */}
                <button
                  type="button"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage >= totalPages || loading}
                  className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-all inline-flex items-center ${
                    currentPage >= totalPages
                      ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed opacity-60'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 hover:text-[#0B3D91] cursor-pointer shadow-xs'
                  }`}
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>

              <div className="text-xs text-slate-500">
                Page <strong className="text-slate-900">{currentPage}</strong> of <strong className="text-slate-900">{totalPages}</strong> ({totalRecords} programs)
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
