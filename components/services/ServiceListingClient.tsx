'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Home,
  Sparkles,
  PhoneCall,
  Mail,
  MapPin,
  CheckCircle2,
  Code,
  Smartphone,
  TrendingUp,
  Layers,
  ArrowUpRight,
  Loader2
} from 'lucide-react';
import type { ServiceData } from '@/lib/types';

interface ServiceListingClientProps {
  initialServices: ServiceData[];
  totalCount: number;
  initialPage: number;
  pageSize: number;
  initialTotalPages: number;
  initialCategory: string;
  initialSearch: string;
  categoryCounts: {
    all: number;
    web: number;
    mobile: number;
    marketing: number;
  };
}

export default function ServiceListingClient({
  initialServices,
  totalCount,
  initialPage = 1,
  pageSize = 9,
  initialTotalPages = 1,
  initialCategory = 'all',
  initialSearch = '',
  categoryCounts,
}: ServiceListingClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const listTopRef = useRef<HTMLDivElement>(null);

  const [services, setServices] = useState<ServiceData[]>(initialServices);
  const [totalRecords, setTotalRecords] = useState<number>(totalCount);
  const [totalPages, setTotalPages] = useState<number>(initialTotalPages);

  useEffect(() => {
    setServices(initialServices);
    setTotalRecords(totalCount);
    setTotalPages(initialTotalPages);
  }, [initialServices, totalCount, initialTotalPages]);
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchTerm, setSearchTerm] = useState<string>(initialSearch || '');
  const [counts, setCounts] = useState(categoryCounts);
  const [loading, setLoading] = useState<boolean>(false);

  // Sync state if server props change
  useEffect(() => {
    setServices(initialServices);
    setTotalRecords(totalCount);
    setTotalPages(initialTotalPages);
    setCurrentPage(initialPage);
    setSelectedCategory(initialCategory);
    setSearchTerm(initialSearch);
    setCounts(categoryCounts);
  }, [initialServices, totalCount, initialTotalPages, initialPage, initialCategory, initialSearch, categoryCounts]);

  // Fetch page with category and search filters
  const fetchServices = useCallback(
    async (
      page: number,
      category: string,
      search: string,
      updateHistory = true
    ) => {
      setLoading(true);

      const params = new URLSearchParams();
      if (category && category !== 'all') params.set('category', category);
      if (search && search.trim() !== '') params.set('search', search.trim());
      if (page > 1) params.set('page', String(page));

      const qs = params.toString();
      const apiUrl = qs ? `/api/services?${qs}` : '/api/services';

      if (updateHistory) {
        const nextUrl = qs ? `${pathname}?${qs}` : pathname;
        window.history.pushState(null, '', nextUrl);
      }

      try {
        const res = await fetch(apiUrl);
        const data = await res.json();
        if (data.success) {
          setServices(data.data || []);
          setTotalRecords(data.pagination?.total || 0);
          setTotalPages(data.pagination?.totalPages || 1);
          setCurrentPage(data.pagination?.page || 1);
          if (data.counts) {
            setCounts(data.counts);
          }
        }
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    },
    [pathname]
  );

  // Handle browser back/forward
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const cat = params.get('category') || 'all';
      const search = params.get('search') || '';
      const page = parseInt(params.get('page') || '1', 10);

      setSelectedCategory(cat);
      setSearchTerm(search);
      setCurrentPage(page);
      fetchServices(page, cat, search, false);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [fetchServices]);

  // Category switch
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
    fetchServices(1, cat, searchTerm, true);
  };

  // Search submit
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchServices(1, selectedCategory, searchTerm, true);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
    fetchServices(1, selectedCategory, '', true);
  };

  // Pagination navigation
  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;
    setCurrentPage(newPage);
    fetchServices(newPage, selectedCategory, searchTerm, true);

    if (listTopRef.current) {
      listTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Category Badge Helper
  const getCategoryBadge = (svc: ServiceData) => {
    const raw = (svc.category || svc.subtitle || '').toLowerCase();
    if (raw.includes('mobile') || raw.includes('flutter') || raw.includes('android') || raw.includes('ios')) {
      return {
        label: svc.category || 'Mobile',
        className: 'bg-emerald-600 text-white',
      };
    }
    if (raw.includes('marketing') || raw.includes('seo') || raw.includes('smm')) {
      return {
        label: svc.category || 'Marketing',
        className: 'bg-rose-600 text-white',
      };
    }
    return {
      label: svc.category || 'Web',
      className: 'bg-blue-600 text-white',
    };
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

  return (
    <div className="bg-slate-50/50 min-h-screen">
      {/* 1. Header Banner & Breadcrumb matching Akash Technolabs */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-white to-slate-50/50 py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-xs font-semibold text-slate-500 mb-4">
            <Link href="/" className="hover:text-[#0B3D91] flex items-center transition-colors">
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#0B3D91] font-bold">Service List</span>
          </nav>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100/70 text-[#0B3D91] text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
              <span>Enterprise IT & Software Engineering</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Our Technology Services
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From custom web development and cross-platform mobile apps to bespoke software systems and growth marketing, discover our full-cycle digital solutions designed to scale your business.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Category Navigation Tabs & Search Bar */}
      <section ref={listTopRef} className="py-8 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-20 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category Filter Tabs: All | Web | Mobile | Marketing */}
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'all', label: 'All', count: counts.all, icon: Layers },
                { id: 'web', label: 'Web', count: counts.web, icon: Code },
                { id: 'mobile', label: 'Mobile', count: counts.mobile, icon: Smartphone },
                { id: 'marketing', label: 'Marketing', count: counts.marketing, icon: TrendingUp },
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleCategoryChange(tab.id)}
                    className={`inline-flex items-center space-x-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0B3D91] text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search services..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B3D91] bg-slate-50 focus:bg-white transition-all"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 3. Services Grid Section */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Active filter indication */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
            <div className="text-sm text-slate-600">
              Showing <span className="font-bold text-slate-900">{services.length}</span> of{' '}
              <span className="font-bold text-slate-900">{totalRecords}</span> services
              {selectedCategory !== 'all' && (
                <span className="ml-1 text-slate-500">
                  in <span className="font-semibold capitalize text-[#0B3D91]">{selectedCategory}</span>
                </span>
              )}
              {searchTerm && (
                <span className="ml-1 text-slate-500">
                  matching &quot;<span className="font-semibold text-slate-800">{searchTerm}</span>&quot;
                </span>
              )}
            </div>

            {(selectedCategory !== 'all' || searchTerm) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchTerm('');
                  setCurrentPage(1);
                  fetchServices(1, 'all', '', true);
                }}
                className="text-xs font-bold text-[#0B3D91] hover:text-[#EF4444] transition-colors"
              >
                Clear all filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="py-24 text-center">
              <Loader2 className="w-10 h-10 animate-spin text-[#0B3D91] mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-600">Loading services...</p>
            </div>
          ) : services.length > 0 ? (
            /* Service Cards Grid - 3 columns matching Akash Technolabs reference */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => {
                const badge = getCategoryBadge(service);
                const displayImage =
                  service.feature ||
                  service.featuredImage ||
                  service.banner ||
                  service.image1 ||
                  'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80';

                // Extract up to 2 features for card snippet
                const featuresList: string[] = (() => {
                  if (Array.isArray(service.features)) return service.features;
                  if (typeof service.features === 'string') {
                    try {
                      return JSON.parse(service.features);
                    } catch {
                      return service.features.split('\n').filter(Boolean);
                    }
                  }
                  return [];
                })().slice(0, 2);

                return (
                  <div
                    key={service.slug || service.id}
                    className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full overflow-hidden group"
                  >
                    {/* Card Top Image Container */}
                    <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                      <img
                        src={displayImage}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      {/* Category Badge overlay */}
                      <div className="absolute top-3.5 left-3.5">
                        <span
                          className={`px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-md ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                      <div>
                        {service.subtitle && (
                          <span className="text-[11px] font-bold text-[#0B3D91] uppercase tracking-wider block mb-1">
                            {service.subtitle}
                          </span>
                        )}
                        <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug line-clamp-1">
                          <Link href={`/services/${service.slug}`}>
                            {service.title}
                          </Link>
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mt-2.5">
                          {service.shortDescription}
                        </p>
                      </div>

                      {/* Feature checkmark pills */}
                      {featuresList.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          {featuresList.map((feat, idx) => (
                            <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#EF4444] shrink-0" />
                              <span className="line-clamp-1">{feat}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Card Footer / Actions */}
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#0B3D91] group-hover:text-[#EF4444] transition-colors"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <Link
                          href={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                          className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-[#0B3D91] hover:text-white transition-all cursor-pointer"
                        >
                          Get Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 max-w-xl mx-auto space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#0B3D91] flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">No Services Found</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                There are no published services matching your search or category filter. Try clearing filters to see all available services.
              </p>
              <div>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSearchTerm('');
                    setCurrentPage(1);
                    fetchServices(1, 'all', '', true);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0B3D91] text-white text-xs font-bold hover:bg-[#082965] transition-all cursor-pointer"
                >
                  View All Services
                </button>
              </div>
            </div>
          )}

          {/* 4. Pagination */}
          {totalPages > 1 && (
            <div className="mt-14 flex items-center justify-center space-x-2">
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1 || loading}
                className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                <span>Previous</span>
              </button>

              <div className="flex items-center space-x-1.5">
                {getPageNumbers().map((p, idx) => {
                  if (p === '...') {
                    return (
                      <span key={`dots-${idx}`} className="px-3 py-2 text-xs font-bold text-slate-400">
                        ...
                      </span>
                    );
                  }
                  const num = p as number;
                  const isCur = num === currentPage;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => handlePageChange(num)}
                      disabled={loading}
                      className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isCur
                          ? 'bg-[#0B3D91] text-white shadow-md'
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages || loading}
                className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 5. Contact Information Section matching Akash Technolabs */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#0B3D91] to-[#082965] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                  <span>Let&apos;s Build Something Great Together</span>
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
                  Have a Project in Mind? Get Expert Guidance.
                </h2>
                <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Whether you require custom web architecture, mobile app engineering, or full-scale enterprise software, our senior engineers in Ahmedabad are ready to turn your concept into reality.
                </p>

                {/* Direct Contact Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-xs">
                  <a
                    href="tel:+919586248516"
                    className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4 text-[#EF4444] shrink-0" />
                    <span className="font-semibold truncate">+91 95862 48516</span>
                  </a>

                  <a
                    href="mailto:info@aarniktechnology.com"
                    className="flex items-center space-x-2 bg-white/10 hover:bg-white/20 px-3.5 py-2.5 rounded-xl transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#EF4444] shrink-0" />
                    <span className="font-semibold truncate">info@aarniktechnology.com</span>
                  </a>

                  <div className="flex items-center space-x-2 bg-white/10 px-3.5 py-2.5 rounded-xl">
                    <MapPin className="w-4 h-4 text-[#EF4444] shrink-0" />
                    <span className="font-semibold truncate">Ahmedabad, Gujarat</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center lg:items-end">
                <Link
                  href="/get-a-quote"
                  className="px-6 py-3.5 rounded-xl bg-[#EF4444] hover:bg-[#DC2626] font-bold text-sm text-white shadow-lg text-center transition-all inline-flex items-center justify-center space-x-2"
                >
                  <span>Request a Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-bold text-sm text-white text-center transition-all inline-flex items-center justify-center space-x-2"
                >
                  <span>Schedule Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

