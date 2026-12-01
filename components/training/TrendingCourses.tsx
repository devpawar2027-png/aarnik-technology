'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Clock, Monitor, ArrowRight, Flame } from 'lucide-react';
import { TrainingCourseData } from '@/lib/training-data';

interface TrendingCoursesProps {
  courses: TrainingCourseData[];
  onEnquireCourse: (course: TrainingCourseData) => void;
}

export default function TrendingCourses({ courses, onEnquireCourse }: TrendingCoursesProps) {
  const trendingCourses = courses.filter((c) => c.isTrending);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with "View All Courses" Action */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-red-100 text-[#E31C25] text-xs font-bold uppercase tracking-wider mb-2 border border-red-200">
              <Flame className="w-3.5 h-3.5" />
              <span>IN-DEMAND SKILLS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Trending Professional Courses
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl font-normal">
              High-growth technical career paths with highest employer demand across full stack web, mobile, and backend engineering.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <Link
              href="/training/courses"
              className="inline-flex items-center px-4 py-2 rounded-lg bg-white border border-slate-200 text-[#0B3D91] hover:text-[#E31C25] font-bold text-xs sm:text-sm shadow-xs transition-colors"
            >
              <span>View All Courses</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>

        {/* Trending Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trendingCourses.slice(0, 6).map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-red-200 transition-all duration-300 flex flex-col group"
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

                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-[#E31C25] text-white shadow-xs">
                    Trending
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
                </div>

                <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <Link
                    href={`/training/${course.slug}`}
                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-[13px] font-bold transition-colors text-center"
                  >
                    <span>View Details</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => onEnquireCourse(course)}
                    className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white text-xs sm:text-[13px] font-bold shadow-xs transition-colors text-center cursor-pointer"
                  >
                    <span>Enquire Now</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

