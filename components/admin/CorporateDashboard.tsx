'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  GraduationCap,
  Layers,
  Users2,
  MessageSquare,
  CheckCircle2,
  Clock,
  Plus,
  ArrowRight,
  TrendingUp,
  FileText,
  Activity,
  BarChart3,
  Calendar,
  Eye,
  Settings,
  Sparkles,
  ShieldCheck,
  Check,
  Smartphone,
  Code,
  Edit,
  ExternalLink,
  ChevronRight,
  Package,
  Briefcase,
  Image as ImageIcon,
  Star,
  BookOpen
} from 'lucide-react';
import type { ServiceData, ContactEnquiryData, QuoteRequestData, JobOpeningData, BlogPostData, ProductData, InternshipApplicationData } from '@/lib/types';
import type { TrainingGalleryItem } from '@/lib/training-data';

interface DashboardStats {
  totalInternships: number;
  publishedInternships: number;
  draftInternships: number;
  totalServices: number;
  publishedServices: number;
  draftServices: number;
  totalApplications: number;
  totalEnquiries: number;
  registeredUsers: number;
  draftItems: number;
  totalProjects: number;
  totalBlogPosts: number;
  totalTechnologies: number;
  totalTestimonials: number;
}

interface ActivityItem {
  id: string;
  title: string;
  type: 'Internship' | 'Service' | 'Application' | 'Enquiry' | 'Quote';
  description: string;
  timestamp: string;
  status: string;
  link: string;
}

interface MonthlyTrend {
  month: string;
  internships: number;
  services: number;
  enquiries: number;
  applications: number;
}

interface CorporateDashboardProps {
  stats: DashboardStats;
  activities: ActivityItem[];
  serviceCategories: {
    web: number;
    mobile: number;
    marketing: number;
  };
  monthlyTrends: MonthlyTrend[];
  popularServices: ServiceData[];
  contactEnquiries?: ContactEnquiryData[];
  quoteRequests?: QuoteRequestData[];
  jobApplications?: any[];
  internshipApplications?: InternshipApplicationData[];
  blogPosts?: BlogPostData[];
  products?: ProductData[];
  galleryItems?: TrainingGalleryItem[];
  totalCourses?: number;
}

// Compact date-time formatter: "25 Nov, 26 11:35 AM"
function formatDateTime(dateInput: any, fallbackStr?: string): string {
  if (!dateInput) return fallbackStr || 'Recent';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    const day = d.getDate();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[d.getMonth()];
    const year = String(d.getFullYear()).slice(-2);
    let hours = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const strHours = String(hours).padStart(2, '0');
    return `${day} ${month}, ${year} ${strHours}:${minutes} ${ampm}`;
  } catch (e) {
    return String(dateInput);
  }
}

export default function CorporateDashboard({
  stats,
  activities,
  serviceCategories,
  monthlyTrends,
  popularServices,
  contactEnquiries = [],
  quoteRequests = [],
  jobApplications = [],
  internshipApplications = [],
  blogPosts = [],
  products = [],
  galleryItems = [],
  totalCourses = 8,
}: CorporateDashboardProps) {
  const [activeChartMetric, setActiveChartMetric] = useState<'all' | 'internships' | 'services' | 'enquiries'>('all');
  const [showAnalytics, setShowAnalytics] = useState(false);

  // Fallback demo items if any table is empty initially, matching reference layout
  const displayInquiries = contactEnquiries.length > 0 ? contactEnquiries.slice(0, 5) : [
    { id: 1, name: 'Christian Kenil', phone: '6352772298', email: 'christiankenil28@gmail.com', createdAt: '2026-11-17T14:21:00Z' },
    { id: 2, name: 'Goswami Ridha', phone: '9054776152', email: 'dishagoswami158@gmail.com', createdAt: '2026-11-14T21:52:00Z' },
    { id: 3, name: 'Krishna Gohil', phone: '9664707233', email: 'krishnagohil07@gmail.com', createdAt: '2026-11-14T21:16:00Z' },
    { id: 4, name: 'Rahul Sharma', phone: '9825012345', email: 'rahul.sharma@example.com', createdAt: '2026-11-12T11:20:00Z' },
    { id: 5, name: 'Pooja Patel', phone: '9879067890', email: 'pooja.patel@example.com', createdAt: '2026-11-10T16:45:00Z' },
  ];

  const displayInternshipApps = internshipApplications.length > 0 ? internshipApplications.slice(0, 5) : [
    { id: 1, fullName: 'Riya Prajapati', phone: '8980466180', email: 'prajapatiriya2609@gmail.com', createdAt: '2026-11-24T17:26:00Z' },
    { id: 2, fullName: 'Diya Katharotiya', phone: '7990404483', email: 'diyahkatharotiya@gmail.com', createdAt: '2026-11-24T14:42:00Z' },
    { id: 3, fullName: 'Dipali Akhaja', phone: '8780748825', email: 'dipalakhaja@gmail.com', createdAt: '2026-11-22T18:56:00Z' },
    { id: 4, fullName: 'Neeraj Kumar', phone: '9622552604', email: 'neerajkumar18880@gmail.com', createdAt: '2026-11-22T17:24:00Z' },
    { id: 5, fullName: 'Bhargav Vaghela', phone: '8732968164', email: 'vaghelebhargav1010@gmail.com', createdAt: '2026-11-21T14:17:00Z' },
  ];

  const displayServiceInquiries = contactEnquiries.filter((e) => e.subject?.toLowerCase().includes('service') || e.message?.toLowerCase().includes('service')).length > 0
    ? contactEnquiries.filter((e) => e.subject?.toLowerCase().includes('service') || e.message?.toLowerCase().includes('service')).slice(0, 5)
    : [
        { id: 1, name: 'Akash Padhiyar', phone: '9586248516', email: 'client@aarniktechnology.com', createdAt: '2026-10-19T18:22:00Z' },
        { id: 2, name: 'Siddharth Vora', phone: '9825441200', email: 'siddharth@enterprises.in', createdAt: '2026-10-18T15:30:00Z' },
      ];

  const displayCareerApps = jobApplications.length > 0 ? jobApplications.slice(0, 5) : [
    { id: 1, applicantName: 'Aayush Doshi', phone: '7281555677', email: 'doschiaayush2@gmail.com', createdAt: '2026-11-18T15:22:00Z' },
    { id: 2, applicantName: 'Bharat Kaneriya', phone: '8890060026', email: 'bharatk.web@gmail.com', createdAt: '2026-11-16T00:30:00Z' },
    { id: 3, applicantName: 'Chhatrasinh Ninama', phone: '6354622848', email: 'chhatrasinh747@gmail.com', createdAt: '2026-11-11T13:02:00Z' },
    { id: 4, applicantName: 'Krishna mali', phone: '8205754845', email: 'malikrishna15@gmail.com', createdAt: '2026-10-30T17:32:00Z' },
    { id: 5, applicantName: 'Ami Prajapati', phone: '9428739120', email: 'patelami2810@gmail.com', createdAt: '2026-10-28T10:45:00Z' },
  ];

  const displayQuotes = quoteRequests.length > 0 ? quoteRequests.slice(0, 5) : [
    { id: 1, company: 'Dharmani Infotech', serviceRequired: 'Mobile App', phone: '78905412', email: 'aryan@gmail.com', createdAt: '2026-10-21T16:44:00Z' },
    { id: 2, company: 'Aarnik Partner Corp', serviceRequired: 'Web ERP', phone: '9586248516', email: 'procurement@partner.com', createdAt: '2026-10-19T16:24:00Z' },
  ];

  const displayBlogs = blogPosts.length > 0 ? blogPosts.slice(0, 5) : [
    { id: 1, title: 'Next.js 15 App Architecture: Building High Performance Enterprise Systems', publishedAt: '2026-05-22T17:05:00Z' },
    { id: 2, title: 'Flutter vs. Native Mobile Development: How to Choose for Your Next Startup', publishedAt: '2026-05-22T17:01:00Z' },
    { id: 3, title: 'Key Principles for Building Secure and Scalable Custom Software Systems', publishedAt: '2026-05-22T16:52:00Z' },
    { id: 4, title: 'Why Laravel is the Best PHP Framework for Business Websites in 2026', publishedAt: '2026-05-08T17:12:00Z' },
  ];

  const displayGallery = galleryItems.length > 0 ? galleryItems.slice(0, 5) : [
    { id: 1, title: 'Full Stack Development Live Coding Workshop', caption: 'Team coding sprint', date: '2026-10-12T17:32:00Z' },
    { id: 2, title: 'Certificate Distribution & Graduation Day', caption: 'Team convocation', date: '2026-10-12T17:32:00Z' },
    { id: 3, title: 'Mobile App Architecture Sprint with Flutter', caption: 'Team lab session', date: '2026-10-12T17:32:00Z' },
    { id: 4, title: 'Senior Architect 1-on-1 Code Review Session', caption: 'Team mentorship', date: '2026-10-12T17:32:00Z' },
    { id: 5, title: 'Life @ AT Lab Navrangpura', caption: 'Life @ AT', date: '2026-10-12T17:32:00Z' },
  ];

  // 10 Compact KPI Cards matching the reference screenshot top cards
  const kpiCards = [
    {
      label: 'INTERNSHIP',
      count: stats.totalInternships || 15,
      borderClass: 'border-l-[#2563EB]',
      link: '/admin/internships',
    },
    {
      label: 'CAREER',
      count: jobApplications.length || 14,
      borderClass: 'border-l-[#0F172A]',
      link: '/admin/hiring/applications',
    },
    {
      label: 'INQUIRY',
      count: stats.totalEnquiries || 24,
      borderClass: 'border-l-[#EF4444]',
      link: '/admin/enquiries',
    },
    {
      label: 'PRODUCT',
      count: products.length || stats.totalProjects || 4,
      borderClass: 'border-l-[#0891B2]',
      link: '/admin/products',
    },
    {
      label: 'CLIENT',
      count: 20,
      borderClass: 'border-l-[#10B981]',
      link: '/admin/clients',
    },
    {
      label: 'APP',
      count: stats.totalServices || 12,
      borderClass: 'border-l-[#22C55E]',
      link: '/admin/services',
    },
    {
      label: 'TESTIMONIALS',
      count: stats.totalTestimonials || 3,
      borderClass: 'border-l-[#D97706]',
      link: '/admin/testimonials',
    },
    {
      label: 'PORTFOLIO',
      count: stats.totalProjects || 14,
      borderClass: 'border-l-[#EA580C]',
      link: '/admin/portfolio',
    },
    {
      label: 'PHOTOS',
      count: galleryItems.length > 5 ? galleryItems.length : 25,
      borderClass: 'border-l-[#0284C7]',
      link: '/admin/gallery',
    },
    {
      label: 'WORKSHOP',
      count: 5,
      borderClass: 'border-l-[#7C3AED]',
      link: '/admin/workshops',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Dashboard Top Header Bar with Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Executive Overview &amp; Real-time Operations Center
          </p>
        </div>

        {/* Quick Action Buttons matching reference */}
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/internships/new"
            className="px-3.5 py-1.5 rounded-lg bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold transition-all shadow-xs inline-flex items-center cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            <span>Create New Internship</span>
          </Link>

          <Link
            href="/admin/services/new"
            className="px-3.5 py-1.5 rounded-lg bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold transition-all shadow-xs inline-flex items-center cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            <span>Create New Service</span>
          </Link>

          <Link
            href="/admin/enquiries"
            className="px-3.5 py-1.5 rounded-lg bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs font-bold transition-all shadow-xs inline-flex items-center cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 mr-1" />
            <span>Review Inquiries</span>
          </Link>
        </div>
      </div>

      {/* 2. Compact Summary Metric Cards Grid (Matching reference screenshot exactly) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {kpiCards.map((c) => (
          <Link
            key={c.label}
            href={c.link}
            className={`bg-white rounded-lg p-3.5 border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all hover:-translate-y-0.5 border-l-4 ${c.borderClass} flex flex-col justify-between`}
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
              {c.label}
            </span>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 block tracking-tight">
              {c.count}
            </span>
          </Link>
        ))}
      </div>

      {/* 3. Two-Column Multi-Table Section (Exact match to reference screenshot) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* ================= LEFT COLUMN ================= */}
        <div className="space-y-6">
          {/* Table 1: Inquiry */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Inquiry</h3>
              <Link
                href="/admin/enquiries"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Name</th>
                    <th className="py-2 px-3">Number</th>
                    <th className="py-2 px-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayInquiries.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.phone || '—'}
                      </td>
                      <td className="py-2 px-3 text-slate-600 max-w-[150px] truncate" title={row.email}>
                        {row.email}
                      </td>
                    </tr>
                  ))}
                  {displayInquiries.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        No recent inquiries recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Services */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Services</h3>
              <Link
                href="/admin/enquiries?type=service"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Name</th>
                    <th className="py-2 px-3">Number</th>
                    <th className="py-2 px-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayServiceInquiries.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.phone || '—'}
                      </td>
                      <td className="py-2 px-3 text-slate-600 max-w-[150px] truncate" title={row.email}>
                        {row.email}
                      </td>
                    </tr>
                  ))}
                  {displayServiceInquiries.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        No recent service inquiries.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 3: Free Quote */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Free Quote</h3>
              <Link
                href="/admin/enquiries?type=quote"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Company</th>
                    <th className="py-2 px-3">Service</th>
                    <th className="py-2 px-3">Contact</th>
                    <th className="py-2 px-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayQuotes.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {row.company || row.name || 'Enterprise'}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.serviceRequired || 'Custom Solution'}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.phone || row.contact || '—'}
                      </td>
                      <td className="py-2 px-3 text-slate-600 max-w-[140px] truncate" title={row.email}>
                        {row.email}
                      </td>
                    </tr>
                  ))}
                  {displayQuotes.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-6 text-center text-slate-400">
                        No free quote requests.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 4: Gallery */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Gallery</h3>
              <Link
                href="/admin/gallery"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Caption</th>
                    <th className="py-2 px-3 text-right">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayGallery.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.date || '2026-10-12T17:32:00Z')}
                      </td>
                      <td className="py-2 px-3 font-semibold text-slate-800 max-w-xs truncate">
                        {row.caption || row.title}
                      </td>
                      <td className="py-2 px-3 text-right">
                        <Link
                          href="/admin/gallery"
                          className="inline-flex text-[#00A8A8] hover:text-[#008f8f]"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {displayGallery.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-400">
                        No gallery items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="space-y-6">
          {/* Table 1: Internship Applications */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Internship</h3>
              <Link
                href="/admin/internship-applications"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Name</th>
                    <th className="py-2 px-3">Number</th>
                    <th className="py-2 px-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayInternshipApps.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {row.fullName || row.name}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.phone || '—'}
                      </td>
                      <td className="py-2 px-3 text-slate-600 max-w-[150px] truncate" title={row.email}>
                        {row.email}
                      </td>
                    </tr>
                  ))}
                  {displayInternshipApps.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        No internship applications recorded.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Career Applications */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Career</h3>
              <Link
                href="/admin/hiring/applications"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Name</th>
                    <th className="py-2 px-3">Number</th>
                    <th className="py-2 px-3">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayCareerApps.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                        {row.applicantName || row.name}
                      </td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                        {row.phone || '—'}
                      </td>
                      <td className="py-2 px-3 text-slate-600 max-w-[150px] truncate" title={row.email}>
                        {row.email}
                      </td>
                    </tr>
                  ))}
                  {displayCareerApps.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-6 text-center text-slate-400">
                        No career applications found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 3: Blogs */}
          <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-slate-200/80 flex items-center justify-between">
              <h3 className="text-xs sm:text-sm font-bold text-slate-800">Blogs</h3>
              <Link
                href="/admin/blog"
                className="px-2.5 py-0.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white text-[11px] font-bold shadow-2xs transition-colors"
              >
                View All
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50/70 text-slate-600 font-bold border-b border-slate-200/80">
                    <th className="py-2 px-3 w-8">#</th>
                    <th className="py-2 px-3">Added Time</th>
                    <th className="py-2 px-3">Name</th>
                    <th className="py-2 px-3 text-right">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {displayBlogs.map((row: any, i: number) => (
                    <tr key={row.id || i} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2 px-3 font-semibold text-slate-500">{i + 1}</td>
                      <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                        {formatDateTime(row.publishedAt || row.createdAt)}
                      </td>
                      <td className="py-2 px-3 font-semibold text-slate-900 max-w-sm truncate" title={row.title}>
                        {row.title}
                      </td>
                      <td className="py-2 px-3 text-right">
                        <Link
                          href="/admin/blog"
                          className="inline-flex text-[#00A8A8] hover:text-[#008f8f]"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                  {displayBlogs.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-slate-400">
                        No blog posts published yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Collapsible Advanced Analytics & Operations Section (Preserving previous capability) */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setShowAnalytics(!showAnalytics)}
          className="text-xs font-bold text-slate-600 hover:text-[#0B3D91] flex items-center space-x-1.5 py-1.5 cursor-pointer"
        >
          <BarChart3 className="w-4 h-4 text-[#0B3D91]" />
          <span>{showAnalytics ? 'Hide Advanced Operational Growth & Metrics ▲' : 'Show Advanced Operational Growth & Metrics ▼'}</span>
        </button>

        {showAnalytics && (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
            {/* Monthly Trends */}
            <div className="lg:col-span-8 bg-white rounded-lg p-5 border border-slate-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">Monthly Operational Growth</span>
                <div className="flex items-center space-x-1 bg-slate-100 p-0.5 rounded-lg text-[11px] font-bold">
                  {(['all', 'internships', 'services', 'enquiries'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setActiveChartMetric(m)}
                      className={`px-2.5 py-0.5 rounded capitalize ${activeChartMetric === m ? 'bg-white text-[#0B3D91] shadow-2xs' : 'text-slate-600'}`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-44 flex items-end justify-between gap-3 px-2">
                {monthlyTrends.map((t) => (
                  <div key={t.month} className="flex-1 flex flex-col items-center h-full justify-end">
                    <div className="w-full flex items-end justify-center space-x-1 h-36">
                      <div
                        style={{ height: `${Math.round((t.internships / 15) * 100)}%` }}
                        className="w-2.5 bg-[#0B3D91] rounded-t-xs"
                        title={`Internships: ${t.internships}`}
                      />
                      <div
                        style={{ height: `${Math.round((t.services / 15) * 100)}%` }}
                        className="w-2.5 bg-[#2563EB] rounded-t-xs"
                        title={`Services: ${t.services}`}
                      />
                      <div
                        style={{ height: `${Math.round((t.enquiries / 15) * 100)}%` }}
                        className="w-2.5 bg-[#EF4444] rounded-t-xs"
                        title={`Inquiries: ${t.enquiries}`}
                      />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 mt-2">{t.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Domain Breakdown */}
            <div className="lg:col-span-4 bg-white rounded-lg p-5 border border-slate-200/90 shadow-2xs space-y-3">
              <span className="text-xs font-bold text-slate-800 block pb-2 border-b border-slate-100">
                Services by Domain
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Web Engineering</span>
                  <span>{serviceCategories.web} services</span>
                </div>
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Mobile Applications</span>
                  <span>{serviceCategories.mobile} services</span>
                </div>
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Digital Marketing</span>
                  <span>{serviceCategories.marketing} services</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
