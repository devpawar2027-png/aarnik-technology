'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Clock,
  Monitor,
  CheckCircle2,
  Calendar,
  Award,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Send,
  Layers,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { TrainingCourseData } from '@/lib/training-data';
import QuickTrainingInquiryForm from './QuickTrainingInquiryForm';

interface CourseDetailClientProps {
  course: TrainingCourseData;
  relatedCourses: TrainingCourseData[];
  allCourses: TrainingCourseData[];
}

export default function CourseDetailClient({
  course,
  relatedCourses,
  allCourses,
}: CourseDetailClientProps) {
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const toggleModule = (idx: number) => {
    setOpenModuleIdx(openModuleIdx === idx ? null : idx);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaqIdx(openFaqIdx === idx ? null : idx);
  };

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white">
      {/* 1. Course Hero Section */}
      <section className="relative w-full bg-[#0B1528] text-white py-16 sm:py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={course.banner || course.image}
            alt={course.title}
            fill
            priority
            className="object-cover object-center opacity-25 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060D1A] via-[#0A1628]/95 to-[#0B1528]/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-slate-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-[#E31C25] font-bold">&bull;</span>
            <Link href="/training" className="hover:text-white transition-colors">
              Training
            </Link>
            <span className="text-[#E31C25] font-bold">&bull;</span>
            <span className="text-white font-semibold truncate max-w-xs sm:max-w-md">
              {course.title}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              {/* Category Badge */}
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#E31C25]" />
                <span>{course.category}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
                {course.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal max-w-2xl mb-8">
                {course.shortDescription}
              </p>

              {/* Meta Specs Bar */}
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-200 mb-8">
                <div className="flex items-center space-x-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/15 backdrop-blur-xs">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>Duration: <strong>{course.duration}</strong></span>
                </div>
                <div className="flex items-center space-x-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/15 backdrop-blur-xs">
                  <Monitor className="w-4 h-4 text-emerald-400" />
                  <span>Mode: <strong>{course.learningMode}</strong></span>
                </div>
                <div className="flex items-center space-x-1.5 bg-white/10 px-3.5 py-1.5 rounded-lg border border-white/15 backdrop-blur-xs">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Certified Course</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToInquiry}
                  className="inline-flex items-center px-6 py-3 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white font-bold text-sm shadow-md transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <Send className="w-4 h-4 mr-2" />
                  <span>Enquire Now for Next Batch</span>
                </button>
                <a
                  href="#curriculum"
                  className="inline-flex items-center px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-colors"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  <span>View Curriculum Syllabus</span>
                </a>
              </div>
            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-4 hidden lg:block">
              <div className="relative h-72 w-full rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Content Details & Curriculum */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column (8 cols): Overview, Objectives, Syllabus, FAQs */}
            <div className="lg:col-span-8 space-y-14">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                  Course Overview
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal mb-4">
                  {course.fullDescription}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {course.overview}
                </p>
              </div>

              {/* Learning Objectives */}
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6 pb-2 border-b border-slate-100">
                  What You Will Learn
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {course.learningObjectives.map((obj, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex items-start space-x-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                        {obj}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Covered */}
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                  Technologies Covered
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {course.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-[#0B3D91] border border-blue-200 shadow-2xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Curriculum Accordion */}
              <div id="curriculum">
                <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100">
                  <h2 className="text-2xl font-extrabold text-slate-900">
                    Comprehensive Curriculum Syllabus
                  </h2>
                  <span className="text-xs font-semibold text-slate-500">
                    {course.curriculum.length} Core Modules
                  </span>
                </div>

                <div className="space-y-3.5">
                  {course.curriculum.map((mod, idx) => {
                    const isOpen = openModuleIdx === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-200 overflow-hidden shadow-xs transition-all"
                      >
                        <button
                          type="button"
                          onClick={() => toggleModule(idx)}
                          className="w-full p-4 sm:p-5 text-left bg-slate-50/80 hover:bg-slate-100/80 flex items-center justify-between transition-colors cursor-pointer"
                        >
                          <span className="font-bold text-sm sm:text-base text-slate-900">
                            {mod.moduleTitle}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-slate-500 transition-transform duration-200 shrink-0 ml-3 ${
                              isOpen ? 'rotate-180 text-[#0B3D91]' : ''
                            }`}
                          />
                        </button>

                        {isOpen && (
                          <div className="p-5 bg-white border-t border-slate-200/90 space-y-2.5">
                            {mod.topics.map((t, i) => (
                              <div
                                key={i}
                                className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                              >
                                <span className="text-[#E31C25] font-bold shrink-0 mt-0.5">•</span>
                                <span>{t}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Frequently Asked Questions */}
              {course.faqs && course.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mb-6 pb-2 border-b border-slate-100">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {course.faqs.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div
                          key={idx}
                          className="rounded-xl border border-slate-200 overflow-hidden shadow-xs"
                        >
                          <button
                            type="button"
                            onClick={() => toggleFaq(idx)}
                            className="w-full p-4 text-left bg-slate-50 hover:bg-slate-100 flex items-center justify-between cursor-pointer"
                          >
                            <span className="font-bold text-sm text-slate-900">
                              {faq.question}
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-500 transition-transform ${
                                isOpen ? 'rotate-180 text-[#0B3D91]' : ''
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="p-4 bg-white border-t border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Sidebar (4 cols): Course Snapshot & Related Courses */}
            <div className="lg:col-span-4 space-y-8">
              {/* Snapshot Card */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/90 shadow-sm space-y-5 sticky top-28">
                <h3 className="text-lg font-bold text-slate-900 pb-3 border-b border-slate-200">
                  Course Snapshot
                </h3>

                <div className="space-y-3 text-xs sm:text-sm text-slate-700">
                  <div>
                    <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                      Eligibility
                    </span>
                    <span className="font-medium text-slate-800">{course.eligibility}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                      Batch Schedule
                    </span>
                    <span className="font-medium text-slate-800">{course.batchInfo}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                      Certification
                    </span>
                    <span className="font-medium text-slate-800">{course.certificationDetails}</span>
                  </div>

                  <div>
                    <span className="text-slate-400 font-semibold block text-[11px] uppercase tracking-wider">
                      Location
                    </span>
                    <span className="font-medium text-slate-800">
                      Aarnik Technology Lab, Navrangpura, Ahmedabad &amp; Live Online
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-2.5">
                  <button
                    type="button"
                    onClick={scrollToInquiry}
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg bg-[#E31C25] hover:bg-[#c9141c] text-white font-bold text-sm shadow-xs transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    <span>Enquire for This Course</span>
                  </button>
                  <a
                    href="tel:+919586248516"
                    className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-800 hover:text-[#0B3D91] font-bold text-xs transition-colors"
                  >
                    <span>Call Training Advisor: +91 95862 48516</span>
                  </a>
                </div>
              </div>

              {/* Related Courses */}
              {relatedCourses.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
                  <h3 className="font-bold text-base text-slate-900 pb-2 border-b border-slate-100">
                    Related Learning Tracks
                  </h3>
                  <div className="space-y-3">
                    {relatedCourses.slice(0, 3).map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/training/${rel.slug}`}
                        className="group block p-3 rounded-xl hover:bg-slate-50 border border-slate-100 transition-colors"
                      >
                        <h4 className="font-bold text-xs sm:text-sm text-slate-800 group-hover:text-[#0B3D91] transition-colors leading-snug">
                          {rel.title}
                        </h4>
                        <div className="mt-1 flex items-center space-x-3 text-[11px] text-slate-500">
                          <span>{rel.duration}</span>
                          <span>•</span>
                          <span>{rel.learningMode}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inquiry Form Anchor Pre-filled with Course */}
      <QuickTrainingInquiryForm
        courses={allCourses}
        selectedCourseTitle={course.title}
      />
    </div>
  );
}

