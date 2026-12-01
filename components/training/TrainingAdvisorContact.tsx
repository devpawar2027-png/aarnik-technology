'use client';

import React from 'react';
import { Phone, Mail, MapPin, Share2, Linkedin, Twitter, Facebook, Instagram, ArrowUpRight } from 'lucide-react';

export default function TrainingAdvisorContact() {
  return (
    <section id="contact-advisor" className="py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-extrabold text-[#0B3D91] uppercase tracking-wider bg-blue-100/70 px-3 py-1 rounded-full border border-blue-200">
            GET IN TOUCH
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            Speak With Our Training Advisors
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Have questions about course curriculum, available batches, practical project guidance, course certification, or learning options? Contact our team for more information.
          </p>
        </div>

        {/* 4 Contact Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Phone Card */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#0B3D91] flex items-center justify-center mb-5">
                <Phone className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Call Us</h4>
              <p className="text-xs text-slate-500 mb-4 font-normal">
                Speak directly with an advisor during working hours (9:30 AM – 7:00 PM).
              </p>
            </div>
            <a
              href="tel:+919586248516"
              className="inline-flex items-center text-sm font-bold text-[#0B3D91] hover:text-[#E31C25] transition-colors"
            >
              <span>+91 95862 48516</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* 2. Email Card */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-red-300 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-red-100 text-[#E31C25] flex items-center justify-center mb-5">
                <Mail className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Email Us</h4>
              <p className="text-xs text-slate-500 mb-4 font-normal">
                Drop your syllabus inquiries, corporate training needs, or batch questions.
              </p>
            </div>
            <a
              href="mailto:info@aarniktechnology.com"
              className="inline-flex items-center text-sm font-bold text-[#0B3D91] hover:text-[#E31C25] transition-colors truncate"
            >
              <span>info@aarniktechnology.com</span>
              <ArrowUpRight className="w-4 h-4 ml-1 shrink-0" />
            </a>
          </div>

          {/* 3. Office Address Card */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-indigo-300 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-5">
                <MapPin className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Office Address</h4>
              <p className="text-xs text-slate-500 mb-4 font-normal leading-relaxed">
                Visit our campus lab for an in-person counseling session.
              </p>
            </div>
            <address className="not-italic text-xs font-semibold text-slate-700 leading-snug">
              K8 Shree Krishna Center, Navrangpura, Ahmedabad, Gujarat 380009
            </address>
          </div>

          {/* 4. Social Media Card */}
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-5">
                <Share2 className="w-6 h-6 stroke-[2.2]" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-1">Social Media</h4>
              <p className="text-xs text-slate-500 mb-4 font-normal">
                Follow our official channels for tech updates, project showcases, and batch alerts.
              </p>
            </div>
            <div className="flex items-center space-x-3 pt-1">
              <a
                href="https://linkedin.com/company/aarnik-technology"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-[#0B3D91] hover:bg-[#0B3D91] hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/aarniktech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-sky-500 hover:bg-sky-500 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/aarniktechnology"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/aarniktechnology"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-pink-600 hover:bg-pink-600 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

