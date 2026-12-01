'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Clock,
  Monitor,
  ArrowRight,
  Filter,
  Send,
  BookOpen,
  X,
} from 'lucide-react';
import { TrainingCourseData, trainingCategories } from '@/lib/training-data';
import QuickTrainingInquiryForm from './QuickTrainingInquiryForm';

interface CourseListingClientProps {
  initialCourses: TrainingCourseData[];
}

export default function CourseListingClient({ initialCourses }: CourseListingClientProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCourseForInquiry, setSelectedCourseForInquiry] = useState<string>('');

  const filteredCourses = useMemo(() => {
    return initialCourses.filter((course) => {
      // Category filter
      const matchesCategory =
        selectedCategory === 'all' ||
        course.categorySlug.toLowerCase() === selectedCategory.toLowerCase() ||
        course.category.toLowerCase().includes(selectedCategory.toLowerCase());

      // Search filter
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.shortDescription.toLowerCase().includes(q) ||
        course.technologies.some((t) => t.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [initialCourses, selectedCategory, search]);

  const handleEnquire = (courseTitle: string) => {
    setSelectedCourseForInquiry(courseTitle);
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Header Banner */}
      <section className="bg-[#0B1528] text-white py-14 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-300 mb-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#E31C25] font-bold">&bull;</span>
            <Link href="/training" className="hover:text-white transition-colors">
              Training
            </Link>
            <span className="text-[#E31C25] font-bold">&bull;</span>
            <span className="text-white font-semibold">All Courses</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Professional IT Courses Catalog
          </h1>
          <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl font-normal">
            Explore industry-vetted software engineering curriculums, practical hands-on labs, and specialized certifications at Aarnik Technology.
          </p>

          {/* Search & Filter Bar */}
          <div className="mt-8 max-w-2xl relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by course name, technology (e.g. React, Flutter, Python, Node)..."
              className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E31C25] text-xs sm:text-sm backdrop-blur-sm"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. Main Listing Content */}
      <section className="py-14 bg-slate-50 min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex items-center justify-start overflow-x-auto pb-4 mb-8 gap-2 scrollbar-none">
            {trainingCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.slug
                    ? 'bg-[#0B3D91] text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Active Results Count */}
          <div className="mb-6 flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              Showing {filteredCourses.length} of {initialCourses.length} Courses
            </span>
            {(search || selectedCategory !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                }}
                className="text-[#E31C25] hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Course Cards Grid */}
          {filteredCourses.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No Courses Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                No courses matched your search query. Try searching for &quot;React&quot;, &quot;Python&quot;, or select &quot;All Courses&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('all');
                }}
                className="mt-4 px-4 py-2 rounded-lg bg-[#0B3D91] text-white text-xs font-bold"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#0B3D91] text-white shadow-xs">
                        {course.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white/95 font-semibold">
                      <span className="flex items-center space-x-1 bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
                        <Clock className="w-3.5 h-3.5 text-sky-300" />
                        <span>{course.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1 bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
                        <Monitor className="w-3.5 h-3.5 text-emerald-300" />
                        <span>{course.learningMode}</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0B3D91] transition-colors leading-snug">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed font-normal">
                        {course.shortDescription}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {course.technologies.slice(0, 4).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/training/${course.slug}`}
                        className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-[13px] font-bold transition-colors text-center"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1 text-slate-500" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleEnquire(course.title)}
                        className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white text-xs sm:text-[13px] font-bold shadow-xs transition-colors text-center cursor-pointer"
                      >
                        <Send className="w-3 h-3 mr-1" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Inquiry Form Anchor */}
      <QuickTrainingInquiryForm
        courses={initialCourses}
        selectedCourseTitle={selectedCourseForInquiry}
      />
    </div>
  );
}

