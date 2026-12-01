'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Monitor, ArrowRight, Send, Check } from 'lucide-react';
import { TrainingCourseData, trainingCategories } from '@/lib/training-data';

interface CourseExplorerProps {
  courses: TrainingCourseData[];
  onEnquireCourse: (course: TrainingCourseData) => void;
}

export default function CourseExplorer({ courses, onEnquireCourse }: CourseExplorerProps) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredCourses = courses.filter((c) => {
    if (activeCategory === 'all') return true;
    return (
      c.categorySlug.toLowerCase() === activeCategory.toLowerCase() ||
      c.category.toLowerCase().includes(activeCategory.toLowerCase())
    );
  });

  return (
    <section id="courses" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-[#0B3D91] uppercase tracking-wider bg-blue-100/70 px-3 py-1 rounded-full border border-blue-200">
            CUTTING-EDGE CURRICULUM
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Explore Our Professional IT Courses
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Choose a learning path that matches your interests and career goals. Explore development technologies, programming languages, frameworks, and modern software engineering practices.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-10 gap-2 scrollbar-none">
          {trainingCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.slug
                  ? 'bg-[#0B3D91] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 flex flex-col group"
            >
              {/* Course Thumbnail Image */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                {/* Badges on Thumbnail */}
                <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-bold bg-[#0B3D91] text-white shadow-xs">
                    {course.category}
                  </span>
                  {course.isTrending && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-[#E31C25] text-white shadow-xs uppercase">
                      Trending
                    </span>
                  )}
                </div>

                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-white/95 font-semibold">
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

              {/* Course Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-[#0B3D91] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed font-normal">
                    {course.shortDescription}
                  </p>

                  {/* Technology Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-700 border border-slate-200/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {course.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-50 text-slate-500">
                        +{course.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions: View Details & Enquire Now */}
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
                    onClick={() => onEnquireCourse(course)}
                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white text-xs sm:text-[13px] font-bold shadow-xs transition-colors text-center cursor-pointer"
                  >
                    <Send className="w-3 h-3 mr-1" />
                    <span>Enquire Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Courses Footer Link */}
        <div className="mt-12 text-center">
          <Link
            href="/training/courses"
            className="inline-flex items-center text-sm font-bold text-[#0B3D91] hover:text-[#E31C25] transition-colors"
          >
            <span>Explore All Specialized Courses &amp; Modules</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

