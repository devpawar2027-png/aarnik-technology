'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  MessageSquare,
  Search,
  Filter,
  Download,
  Eye,
  Trash2,
  Mail,
  Phone,
  RefreshCw,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  Building,
  GraduationCap,
  Briefcase,
  FileText,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ExternalLink,
  Layers,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import type {
  ContactEnquiryData,
  QuoteRequestData,
  JobOpeningData,
  InternshipApplicationData
} from '@/lib/types';
import type { TrainingInquiryData } from '@/lib/training-data';

export type InquiryCategory = 'all' | 'training' | 'internship' | 'service' | 'quote' | 'general' | 'job';

export interface UnifiedInquiryItem {
  id: string; // unique prefixed string: "contact-1", "quote-2", "training-3", "internship-4"
  originalId: number;
  category: 'General' | 'Training' | 'Internship' | 'Service' | 'Free Quote' | 'Job';
  categoryKey: InquiryCategory;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  // Category-specific properties
  company?: string;
  serviceRequired?: string;
  budget?: string;
  timeline?: string;
  course?: string;
  preferredMode?: string;
  city?: string;
  college?: string;
  qualification?: string;
  graduationYear?: string;
  skills?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  linkedInUrl?: string;
  adminNotes?: string;
  jobTitle?: string;
  rawRecord: any;
}

interface AdminInquiryHubProps {
  initialContactEnquiries?: ContactEnquiryData[];
  initialQuoteRequests?: QuoteRequestData[];
  initialTrainingInquiries?: TrainingInquiryData[];
  initialInternshipApplications?: InternshipApplicationData[];
  initialJobApplications?: any[];
  defaultCategory?: InquiryCategory;
  pageTitle?: string;
  pageSubtitle?: string;
}

// Compact date-time formatter: "12 Oct, 2026 06:12 PM"
function formatDateTime(dateInput: any): string {
  if (!dateInput) return '—';
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);
    const day = String(d.getDate()).padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[d.getMonth()];
    const year = d.getFullYear();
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

export default function AdminInquiryHub({
  initialContactEnquiries = [],
  initialQuoteRequests = [],
  initialTrainingInquiries = [],
  initialInternshipApplications = [],
  initialJobApplications = [],
  defaultCategory = 'all',
  pageTitle = 'Inquiry Management System',
  pageSubtitle = 'Centralized multi-category incoming customer leads, student counseling, and quotation requests.',
}: AdminInquiryHubProps) {
  const router = useRouter();

  // Normalize all incoming records
  const initialNormalized = useMemo<UnifiedInquiryItem[]>(() => {
    const list: UnifiedInquiryItem[] = [];

    // 1. Contact Enquiries (General and Service)
    initialContactEnquiries.forEach((c) => {
      const isService =
        (c.subject && /service|web|app|mobile|seo|cloud|solution|development/i.test(c.subject)) ||
        (c.message && /service|web|app|mobile|project|development|software/i.test(c.message));

      list.push({
        id: `contact-${c.id}`,
        originalId: c.id,
        category: isService ? 'Service' : 'General',
        categoryKey: isService ? 'service' : 'general',
        name: c.name || 'Anonymous',
        email: c.email || '—',
        phone: c.phone || '—',
        subject: c.subject || (isService ? 'Service Inquiry' : 'General Question'),
        message: c.message || '',
        status: c.status || 'New',
        createdAt: c.createdAt || new Date().toISOString(),
        rawRecord: c,
      });
    });

    // 2. Quote Requests (Free Quote)
    initialQuoteRequests.forEach((q) => {
      list.push({
        id: `quote-${q.id}`,
        originalId: q.id,
        category: 'Free Quote',
        categoryKey: 'quote',
        name: q.name || 'Anonymous',
        email: q.email || '—',
        phone: q.phone || '—',
        subject: q.serviceRequired ? `Quote: ${q.serviceRequired}` : 'Project Free Quote',
        message: q.projectDetails || '',
        status: q.status || 'New',
        createdAt: q.createdAt || new Date().toISOString(),
        company: q.company || undefined,
        serviceRequired: q.serviceRequired || undefined,
        budget: q.budget || undefined,
        timeline: q.timeline || undefined,
        rawRecord: q,
      });
    });

    // 3. Training Inquiries (Student counseling)
    initialTrainingInquiries.forEach((t) => {
      list.push({
        id: `training-${t.id}`,
        originalId: t.id,
        category: 'Training',
        categoryKey: 'training',
        name: t.fullName || 'Student Applicant',
        email: t.email || '—',
        phone: t.phone || '—',
        subject: t.course ? `Course: ${t.course}` : 'Training Counseling',
        message: t.message || `Course inquiry for ${t.course} (${t.preferredMode || 'Classroom'}) in ${t.city || 'Ahmedabad'}.`,
        status: t.status || 'New',
        createdAt: t.createdAt || new Date().toISOString(),
        course: t.course || undefined,
        preferredMode: t.preferredMode || undefined,
        city: t.city || undefined,
        rawRecord: t,
      });
    });

    // 4. Internship Applications (Internship inquiries)
    initialInternshipApplications.forEach((i) => {
      list.push({
        id: `internship-${i.id}`,
        originalId: i.id,
        category: 'Internship',
        categoryKey: 'internship',
        name: i.fullName || 'Intern Candidate',
        email: i.email || '—',
        phone: i.phone || '—',
        subject: i.internship?.title ? `Internship: ${i.internship.title}` : 'Internship Application',
        message: i.message || `College: ${i.college || '—'}, Degree: ${i.qualification || '—'} (${i.graduationYear || '—'}). Skills: ${i.skills || '—'}`,
        status: i.status || 'Pending',
        createdAt: i.createdAt || new Date().toISOString(),
        college: i.college || undefined,
        qualification: i.qualification || undefined,
        graduationYear: i.graduationYear || undefined,
        skills: i.skills || undefined,
        resumeUrl: i.resume || undefined,
        portfolioUrl: i.portfolioUrl || undefined,
        linkedInUrl: i.linkedInUrl || undefined,
        adminNotes: i.adminNotes || undefined,
        rawRecord: i,
      });
    });

    // 5. Job Applications
    initialJobApplications.forEach((j) => {
      list.push({
        id: `job-${j.id}`,
        originalId: j.id,
        category: 'Job',
        categoryKey: 'job',
        name: j.applicantName || 'Job Applicant',
        email: j.email || '—',
        phone: j.phone || '—',
        subject: j.jobTitle ? `Job: ${j.jobTitle}` : 'Career Application',
        message: j.coverLetter || `Experience: ${j.experience || 'Not specified'}. Resume: ${j.resumeUrl || 'None'}`,
        status: j.status || 'Pending',
        createdAt: j.createdAt || new Date().toISOString(),
        jobTitle: j.jobTitle || undefined,
        resumeUrl: j.resumeUrl || undefined,
        rawRecord: j,
      });
    });

    // Sort newest first by default
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [
    initialContactEnquiries,
    initialQuoteRequests,
    initialTrainingInquiries,
    initialInternshipApplications,
    initialJobApplications,
  ]);

  // Main list state (allows status updates and deletion in current session)
  const [items, setItems] = useState<UnifiedInquiryItem[]>(initialNormalized);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState<InquiryCategory>(defaultCategory);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [sortField, setSortField] = useState<'date' | 'name' | 'category' | 'status'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Pagination States
  const [pageSize, setPageSize] = useState<number>(20);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Notification Toast State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Status updating state per item
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Active View Modal
  const [viewItem, setViewItem] = useState<UnifiedInquiryItem | null>(null);

  // Delete Confirmation Dialog
  const [deleteTarget, setDeleteTarget] = useState<UnifiedInquiryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Helper Toast
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Status change handler
  const handleStatusChange = async (item: UnifiedInquiryItem, newStatus: string) => {
    if (item.status === newStatus) return;
    setUpdatingId(item.id);
    const oldStatus = item.status;

    // Optimistically update local state
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, status: newStatus } : i))
    );
    if (viewItem && viewItem.id === item.id) {
      setViewItem({ ...viewItem, status: newStatus });
    }

    try {
      if (item.categoryKey === 'training') {
        const res = await fetch('/api/training/inquiry', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: item.originalId, status: newStatus }),
        });
        const data = await res.json();
        if (data.success) {
          showToast(`Status updated to "${newStatus}" for Training Inquiry #${item.originalId}`, 'success');
        } else {
          throw new Error(data.error || 'Failed to update status');
        }
      } else if (item.categoryKey === 'internship') {
        const res = await fetch(`/api/admin/internship-applications/${item.originalId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          showToast(`Status updated to "${newStatus}" for Internship Application #${item.originalId}`, 'success');
        } else {
          throw new Error(data.error || 'Failed to update status');
        }
      } else {
        // Contact enquiry, quote, or job
        showToast(
          `Status changed to "${newStatus}" in active session. (Note: Dedicated backend endpoint for ${item.category} will be finalized in backend update).`,
          'info'
        );
      }
    } catch (err: any) {
      // Revert on error
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, status: oldStatus } : i))
      );
      if (viewItem && viewItem.id === item.id) {
        setViewItem({ ...viewItem, status: oldStatus });
      }
      showToast(err.message || 'Error updating status', 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete Record Handler
  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      if (deleteTarget.categoryKey === 'internship') {
        const res = await fetch(`/api/admin/internship-applications/${deleteTarget.originalId}`, {
          method: 'DELETE',
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
          showToast(`Internship application #${deleteTarget.originalId} deleted successfully.`, 'success');
        } else {
          throw new Error(data.error || 'Failed to delete record');
        }
      } else {
        // Remove from session view
        setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
        showToast(`${deleteTarget.category} record removed from view.`, 'success');
      }
    } catch (err: any) {
      showToast(err.message || 'Error deleting record', 'error');
    } finally {
      setIsDeleting(false);
      setDeleteTarget(null);
      if (viewItem && viewItem.id === deleteTarget?.id) {
        setViewItem(null);
      }
    }
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedStatus('all');
    setSearchQuery('');
    setStartDate('');
    setEndDate('');
    setSortField('date');
    setSortOrder('desc');
    setCurrentPage(1);
    showToast('Filters reset to default.', 'info');
  };

  // Filter & Search Logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      // Category Filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'service') {
          if (item.categoryKey !== 'service') return false;
        } else if (selectedCategory === 'quote') {
          if (item.categoryKey !== 'quote') return false;
        } else if (selectedCategory === 'training') {
          if (item.categoryKey !== 'training') return false;
        } else if (selectedCategory === 'internship') {
          if (item.categoryKey !== 'internship') return false;
        } else if (selectedCategory === 'general') {
          if (item.categoryKey !== 'general') return false;
        } else if (selectedCategory === 'job') {
          if (item.categoryKey !== 'job') return false;
        }
      }

      // Status Filter
      if (selectedStatus !== 'all') {
        if (item.status.toLowerCase() !== selectedStatus.toLowerCase()) {
          return false;
        }
      }

      // Date Range Filter
      if (startDate) {
        const itemDate = new Date(item.createdAt).getTime();
        const start = new Date(startDate).setHours(0, 0, 0, 0);
        if (itemDate < start) return false;
      }
      if (endDate) {
        const itemDate = new Date(item.createdAt).getTime();
        const end = new Date(endDate).setHours(23, 59, 59, 999);
        if (itemDate > end) return false;
      }

      // Search Query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const nameMatch = item.name.toLowerCase().includes(q);
        const emailMatch = item.email.toLowerCase().includes(q);
        const phoneMatch = item.phone.toLowerCase().includes(q);
        const subjectMatch = item.subject.toLowerCase().includes(q);
        const messageMatch = item.message.toLowerCase().includes(q);
        const companyMatch = item.company?.toLowerCase().includes(q) || false;
        const courseMatch = item.course?.toLowerCase().includes(q) || false;
        const collegeMatch = item.college?.toLowerCase().includes(q) || false;

        if (
          !nameMatch &&
          !emailMatch &&
          !phoneMatch &&
          !subjectMatch &&
          !messageMatch &&
          !companyMatch &&
          !courseMatch &&
          !collegeMatch
        ) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortField === 'date') {
        const timeA = new Date(a.createdAt).getTime();
        const timeB = new Date(b.createdAt).getTime();
        return sortOrder === 'asc' ? timeA - timeB : timeB - timeA;
      }
      if (sortField === 'name') {
        return sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      }
      if (sortField === 'category') {
        return sortOrder === 'asc'
          ? a.category.localeCompare(b.category)
          : b.category.localeCompare(a.category);
      }
      if (sortField === 'status') {
        return sortOrder === 'asc'
          ? a.status.localeCompare(b.status)
          : b.status.localeCompare(a.status);
      }
      return 0;
    });
  }, [items, selectedCategory, selectedStatus, startDate, endDate, searchQuery, sortField, sortOrder]);

  // Pagination Calculations
  const totalRecords = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safeCurrentPage = Math.max(1, Math.min(currentPage, totalPages));
  const startIndex = totalRecords === 0 ? 0 : (safeCurrentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalRecords);
  const paginatedItems = filteredItems.slice(startIndex, endIndex);

  // Safe Page Navigation Handler
  const goToPage = (pageNumber: number) => {
    const clamped = Math.max(1, Math.min(pageNumber, totalPages));
    setCurrentPage(clamped);
  };

  // Dynamic Pagination Page Numbers Generator
  const getPageNumbers = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages: (number | string)[] = [];
    pages.push(1);

    if (safeCurrentPage > 3) {
      pages.push('ellipsis-start');
    }

    const start = Math.max(2, safeCurrentPage - 1);
    const end = Math.min(totalPages - 1, safeCurrentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (safeCurrentPage < totalPages - 2) {
      pages.push('ellipsis-end');
    }

    pages.push(totalPages);
    return pages;
  };

  // Dynamic Category Counts
  const counts = useMemo(() => {
    return {
      all: items.length,
      training: items.filter((i) => i.categoryKey === 'training').length,
      internship: items.filter((i) => i.categoryKey === 'internship').length,
      service: items.filter((i) => i.categoryKey === 'service').length,
      quote: items.filter((i) => i.categoryKey === 'quote').length,
      general: items.filter((i) => i.categoryKey === 'general').length,
      job: items.filter((i) => i.categoryKey === 'job').length,
    };
  }, [items]);

  // Safe CSV Exporter
  const handleExportCSV = () => {
    if (filteredItems.length === 0) {
      showToast('No records available to export for the current filters.', 'error');
      return;
    }

    const headers = [
      '#',
      'Date Time',
      'Name',
      'Email',
      'Contact',
      'Inquiry Type',
      'Subject',
      'Message',
      'Status',
      'Company / College / City',
      'Course / Service'
    ];

    const sanitizeCell = (text: any) => {
      if (text === null || text === undefined) return '""';
      let str = String(text);
      // Formula injection defense: prepend single quote if cell starts with =, +, -, @
      if (/^[=+\-@]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    };

    const rows = filteredItems.map((item, idx) => [
      idx + 1,
      formatDateTime(item.createdAt),
      sanitizeCell(item.name),
      sanitizeCell(item.email),
      sanitizeCell(item.phone),
      sanitizeCell(item.category),
      sanitizeCell(item.subject),
      sanitizeCell(item.message),
      sanitizeCell(item.status),
      sanitizeCell(item.company || item.college || item.city || '—'),
      sanitizeCell(item.course || item.serviceRequired || item.jobTitle || '—'),
    ]);

    const csvContent =
      '\uFEFF' + // UTF-8 BOM for Microsoft Excel compatibility
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const today = new Date().toISOString().split('T')[0];
    const categoryName = selectedCategory === 'all' ? 'all-inquiries' : `${selectedCategory}-inquiries`;
    link.setAttribute('href', url);
    link.setAttribute('download', `${categoryName}-${today}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Exported ${filteredItems.length} records to ${categoryName}-${today}.csv`, 'success');
  };

  // Badge Color Styles for Inquiry Types
  const getCategoryBadgeClass = (cat: string) => {
    switch (cat) {
      case 'Training':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Internship':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Service':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'Free Quote':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Job':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  // Status Badge Styles
  const getStatusColor = (status: string) => {
    const s = status.toLowerCase();
    if (s.includes('new') || s.includes('pending')) {
      return 'bg-blue-50 text-blue-700 border-blue-200';
    }
    if (s.includes('contacted') || s.includes('progress') || s.includes('review')) {
      return 'bg-amber-50 text-amber-700 border-amber-200';
    }
    if (s.includes('resolved') || s.includes('selected') || s.includes('shortlisted')) {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (s.includes('closed') || s.includes('rejected')) {
      return 'bg-slate-100 text-slate-600 border-slate-300';
    }
    return 'bg-slate-50 text-slate-700 border-slate-200';
  };

  return (
    <div className="space-y-4">
      {/* Toast Notification Alert */}
      {toast && (
        <div
          className={`fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-xs font-bold flex items-center space-x-2 transition-all transform animate-in fade-in slide-in-from-top-2 ${
            toast.type === 'success'
              ? 'bg-[#10B981] text-white'
              : toast.type === 'error'
              ? 'bg-[#EF4444] text-white'
              : 'bg-[#0B3D91] text-white'
          }`}
        >
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 shrink-0" />}
          {toast.type === 'info' && <MessageSquare className="w-4 h-4 shrink-0" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 1. Header Bar with Categories & Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              {pageTitle}
            </h1>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-[#0B3D91] border border-blue-200">
              Live MySQL Hub
            </span>
          </div>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            {pageSubtitle}
          </p>
        </div>

        {/* Quick Category Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1 rounded-xl text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#0B3D91] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            All ({counts.all})
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('training');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedCategory === 'training'
                ? 'bg-[#7C3AED] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Training ({counts.training})
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('internship');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedCategory === 'internship'
                ? 'bg-[#2563EB] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Internship ({counts.internship})
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('service');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedCategory === 'service'
                ? 'bg-[#0891B2] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Services ({counts.service})
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('quote');
              setCurrentPage(1);
            }}
            className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              selectedCategory === 'quote'
                ? 'bg-[#059669] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white'
            }`}
          >
            Free Quotes ({counts.quote})
          </button>
        </div>
      </div>

      {/* 2. Compact Filter Toolbar matching reference screenshot */}
      <div className="bg-white p-3 rounded-lg border border-slate-200/90 shadow-2xs space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-2 text-xs">
          {/* Records Per Page Dropdown */}
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Records / Page
            </label>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#0B3D91]"
            >
              <option value={10}>10 records</option>
              <option value={20}>20 records</option>
              <option value={25}>25 records</option>
              <option value={50}>50 records</option>
              <option value={100}>100 records</option>
            </select>
          </div>

          {/* Inquiry Type / Category Filter */}
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Inquiry Type
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value as InquiryCategory);
                setCurrentPage(1);
              }}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#0B3D91]"
            >
              <option value="all">All Inquiries ({counts.all})</option>
              <option value="training">Training Inquiries ({counts.training})</option>
              <option value="internship">Internship Inquiries ({counts.internship})</option>
              <option value="service">Service Inquiries ({counts.service})</option>
              <option value="quote">Free Quote Inquiries ({counts.quote})</option>
              <option value="general">General Contact ({counts.general})</option>
              <option value="job">Career Applications ({counts.job})</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="md:col-span-2">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-white border border-slate-300 rounded px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-hidden focus:border-[#0B3D91]"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="pending">Pending</option>
              <option value="contacted">Contacted</option>
              <option value="in progress">In Progress</option>
              <option value="shortlisted">Shortlisted</option>
              <option value="selected">Selected</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          {/* Text Search Field */}
          <div className="md:col-span-4">
            <label className="block text-[11px] font-bold text-slate-500 mb-1">
              Search Inquiries
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name, email, phone, subject..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-white border border-slate-300 rounded pl-8 pr-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#0B3D91]"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Date Range & Action Buttons */}
          <div className="md:col-span-2 flex items-end space-x-1.5">
            <button
              type="button"
              onClick={handleExportCSV}
              className="flex-1 px-3 py-1.5 rounded bg-[#00A8A8] hover:bg-[#008f8f] text-white font-bold text-xs shadow-2xs inline-flex items-center justify-center cursor-pointer transition-colors"
              title="Export displayed records to CSV"
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              <span>CSV</span>
            </button>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-2.5 py-1.5 rounded border border-slate-300 hover:bg-slate-100 text-slate-600 font-bold text-xs cursor-pointer transition-colors"
              title="Reset all filters"
            >
              Reset
            </button>
            <button
              type="button"
              onClick={() => {
                router.refresh();
                showToast('Refreshed latest database records.', 'info');
              }}
              className="p-1.5 rounded border border-slate-300 hover:bg-slate-100 text-slate-600 cursor-pointer transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Secondary Date Range Filter Row */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 text-xs">
          <span className="text-[11px] font-bold text-slate-500">Date Range:</span>
          <div className="flex items-center space-x-1">
            <span className="text-[10px] text-slate-400">From</span>
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                setStartDate(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700"
            />
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-[10px] text-slate-400">To</span>
            <input
              type="date"
              value={endDate}
              onChange={(e) => {
                setEndDate(e.target.value);
                setCurrentPage(1);
              }}
              className="bg-white border border-slate-300 rounded px-2 py-0.5 text-xs text-slate-700"
            />
          </div>
          {(startDate || endDate) && (
            <button
              type="button"
              onClick={() => {
                setStartDate('');
                setEndDate('');
                setCurrentPage(1);
              }}
              className="text-[11px] text-red-500 hover:underline font-semibold"
            >
              Clear dates
            </button>
          )}

          <div className="ml-auto text-[11px] text-slate-500 font-medium">
            Showing <strong>{filteredItems.length}</strong> matching inquiry records
          </div>
        </div>
      </div>

      {/* 3. Centralized Inquiries Data Table matching reference screenshot */}
      <div className="bg-white rounded-lg border border-slate-200/90 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr className="bg-slate-50/90 text-slate-700 font-bold border-b border-slate-200/90 select-none">
                <th className="py-2.5 px-3 w-10 text-center">#</th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap"
                  onClick={() => {
                    setSortField('date');
                    setSortOrder(sortField === 'date' && sortOrder === 'desc' ? 'asc' : 'desc');
                  }}
                >
                  <div className="flex items-center space-x-1">
                    <span>Date</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap"
                  onClick={() => {
                    setSortField('name');
                    setSortOrder(sortField === 'name' && sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  <div className="flex items-center space-x-1">
                    <span>Name</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Contact</th>
                <th
                  className="py-2.5 px-3 cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap"
                  onClick={() => {
                    setSortField('category');
                    setSortOrder(sortField === 'category' && sortOrder === 'asc' ? 'desc' : 'asc');
                  }}
                >
                  <div className="flex items-center space-x-1">
                    <span>Inquiry Type</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400" />
                  </div>
                </th>
                <th className="py-2.5 px-3">Subject / Course</th>
                <th className="py-2.5 px-3 max-w-xs">Message Preview</th>
                <th className="py-2.5 px-3 text-center">Status</th>
                <th className="py-2.5 px-3 text-center w-24">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {paginatedItems.map((item, index) => {
                const serialNum = startIndex + index + 1;
                const isItemUpdating = updatingId === item.id;

                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors group"
                  >
                    {/* Serial # */}
                    <td className="py-2 px-3 text-center font-bold text-slate-400 text-[11px]">
                      {serialNum}
                    </td>

                    {/* Formatted Date/Time */}
                    <td className="py-2 px-3 whitespace-nowrap text-slate-600 font-medium">
                      {formatDateTime(item.createdAt)}
                    </td>

                    {/* Submitter Name */}
                    <td className="py-2 px-3 font-bold text-slate-900 whitespace-nowrap">
                      <div className="flex items-center space-x-1">
                        <span>{item.name}</span>
                        {item.company && (
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({item.company})
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Email with mailto */}
                    <td className="py-2 px-3 text-slate-600 whitespace-nowrap max-w-[170px] truncate">
                      {item.email && item.email !== '—' ? (
                        <a
                          href={`mailto:${item.email}?subject=Regarding your inquiry at Aarnik Technology`}
                          className="text-[#0B3D91] hover:underline flex items-center space-x-1"
                          title={item.email}
                        >
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{item.email}</span>
                        </a>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    {/* Contact Number with tel */}
                    <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                      {item.phone && item.phone !== '—' ? (
                        <a
                          href={`tel:${item.phone}`}
                          className="hover:text-[#0B3D91] flex items-center space-x-1 font-mono text-[11px]"
                          title="Click to call"
                        >
                          <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                          <span>{item.phone}</span>
                        </a>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    {/* Inquiry Type Badge */}
                    <td className="py-2 px-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getCategoryBadgeClass(
                          item.category
                        )}`}
                      >
                        {item.category}
                      </span>
                    </td>

                    {/* Subject / Course */}
                    <td className="py-2 px-3 text-slate-800 font-semibold max-w-[160px] truncate" title={item.subject}>
                      {item.subject || '—'}
                    </td>

                    {/* Message Preview with full modal trigger */}
                    <td className="py-2 px-3 text-slate-600 max-w-xs">
                      <p
                        className="truncate cursor-pointer hover:text-slate-900"
                        title="Click to view full message"
                        onClick={() => setViewItem(item)}
                      >
                        {item.message || 'No additional message provided.'}
                      </p>
                    </td>

                    {/* Inline Status Dropdown matching reference screenshot */}
                    <td className="py-2 px-3 text-center">
                      <div className="inline-block relative">
                        <select
                          value={item.status}
                          disabled={isItemUpdating}
                          onChange={(e) => handleStatusChange(item, e.target.value)}
                          className={`text-[11px] font-bold rounded px-2 py-1 border transition-all cursor-pointer focus:outline-hidden ${getStatusColor(
                            item.status
                          )} ${isItemUpdating ? 'opacity-50 cursor-wait' : ''}`}
                        >
                          <option value="New">New</option>
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Shortlisted">Shortlisted</option>
                          <option value="Selected">Selected</option>
                          <option value="Resolved">Resolved</option>
                          <option value="Closed">Closed</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>
                    </td>

                    {/* Action Column */}
                    <td className="py-2 px-3 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center space-x-1.5">
                        <button
                          type="button"
                          onClick={() => setViewItem(item)}
                          className="p-1 rounded text-slate-500 hover:text-[#0B3D91] hover:bg-slate-100 transition-colors cursor-pointer"
                          title="View Complete Inquiry"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(item)}
                          className="p-1 rounded text-slate-400 hover:text-[#EF4444] hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {/* Empty State */}
              {paginatedItems.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2 text-slate-400">
                      <MessageSquare className="w-8 h-8 stroke-1" />
                      <span className="text-xs font-semibold">
                        No inquiry records match your selected criteria.
                      </span>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-xs text-[#0B3D91] hover:underline font-bold"
                      >
                        Reset filters to view all records
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 4. Compact Pagination matching reference screenshot */}
        <div className="px-4 py-3 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center space-x-3 text-slate-500 font-medium">
            {totalRecords === 0 ? (
              <span>Showing 0 of 0 records</span>
            ) : (
              <span>
                Showing <strong className="text-slate-800">{startIndex + 1}</strong>–
                <strong className="text-slate-800">{endIndex}</strong> of{' '}
                <strong className="text-slate-800">{totalRecords}</strong> records
              </span>
            )}

            <span className="text-slate-300">|</span>

            {/* Bottom Records Per Page Selector */}
            <div className="flex items-center space-x-1.5">
              <span className="text-[11px] text-slate-500 font-medium">Per page:</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-white border border-slate-300 rounded px-1.5 py-0.5 text-xs text-slate-700 font-bold focus:outline-hidden focus:border-[#0B3D91] cursor-pointer"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            {/* First Page Button */}
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => goToPage(1)}
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-[11px] transition-colors cursor-pointer select-none"
              title="Navigate to first page"
            >
              &laquo; First
            </button>

            {/* Prev Page Button */}
            <button
              type="button"
              disabled={safeCurrentPage <= 1}
              onClick={() => goToPage(safeCurrentPage - 1)}
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-[11px] transition-colors cursor-pointer select-none"
              title="Navigate to previous page"
            >
              &lsaquo; Prev
            </button>

            {/* Dynamic Page Number Buttons */}
            {getPageNumbers().map((p, idx) => {
              if (typeof p === 'string') {
                return (
                  <span key={`${p}-${idx}`} className="px-1 text-slate-400 select-none">
                    ...
                  </span>
                );
              }
              const isActive = safeCurrentPage === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => goToPage(p)}
                  className={`min-w-[28px] h-7 rounded text-[11px] font-bold transition-all cursor-pointer select-none ${
                    isActive
                      ? 'bg-[#0B3D91] text-white shadow-2xs'
                      : 'border border-slate-200 text-slate-700 bg-white hover:bg-slate-100'
                  }`}
                  title={`Go to page ${p}`}
                >
                  {p}
                </button>
              );
            })}

            {/* Next Page Button */}
            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => goToPage(safeCurrentPage + 1)}
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-[11px] transition-colors cursor-pointer select-none"
              title="Navigate to next page"
            >
              Next &rsaquo;
            </button>

            {/* Last Page Button */}
            <button
              type="button"
              disabled={safeCurrentPage >= totalPages}
              onClick={() => goToPage(totalPages)}
              className="px-2 py-1 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed font-medium text-[11px] transition-colors cursor-pointer select-none"
              title="Navigate to final page"
            >
              Last &raquo;
            </button>
          </div>
        </div>
      </div>

      {/* 5. View Details Modal */}
      {viewItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <span
                  className={`px-2.5 py-0.5 rounded text-[11px] font-bold border ${getCategoryBadgeClass(
                    viewItem.category
                  )}`}
                >
                  {viewItem.category} Inquiry
                </span>
                <span className="text-xs text-slate-400 font-mono">#{viewItem.originalId}</span>
              </div>
              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 text-xs">
              {/* Top Submitter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-lg bg-slate-50 border border-slate-100">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Submitter / Contact Name
                  </span>
                  <span className="text-sm font-bold text-slate-900 mt-0.5 block">
                    {viewItem.name}
                  </span>
                  {viewItem.company && (
                    <span className="text-xs text-slate-500 font-medium">Company: {viewItem.company}</span>
                  )}
                  {viewItem.college && (
                    <span className="text-xs text-slate-500 font-medium">College: {viewItem.college}</span>
                  )}
                  {viewItem.city && (
                    <span className="text-xs text-slate-500 font-medium">Location: {viewItem.city}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                    Direct Contact Methods
                  </span>
                  <div className="flex items-center space-x-2">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <a
                      href={`mailto:${viewItem.email}`}
                      className="font-semibold text-[#0B3D91] hover:underline"
                    >
                      {viewItem.email}
                    </a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <a
                      href={`tel:${viewItem.phone}`}
                      className="font-semibold text-slate-800 hover:underline font-mono"
                    >
                      {viewItem.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Inquiry Metadata Details */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg border border-slate-100 bg-white">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Submitted At</span>
                  <span className="font-semibold text-slate-800 mt-1 block">
                    {formatDateTime(viewItem.createdAt)}
                  </span>
                </div>

                <div className="p-3 rounded-lg border border-slate-100 bg-white">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Current Status</span>
                  <div className="mt-1">
                    <select
                      value={viewItem.status}
                      onChange={(e) => handleStatusChange(viewItem, e.target.value)}
                      className={`text-[11px] font-bold rounded px-2 py-0.5 border ${getStatusColor(
                        viewItem.status
                      )}`}
                    >
                      <option value="New">New</option>
                      <option value="Pending">Pending</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Selected">Selected</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>

                <div className="p-3 rounded-lg border border-slate-100 bg-white">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Inquiry Type</span>
                  <span className="font-bold text-slate-800 mt-1 block">
                    {viewItem.category}
                  </span>
                </div>
              </div>

              {/* Specific Category Fields */}
              {viewItem.categoryKey === 'training' && (
                <div className="p-3 rounded-lg bg-purple-50/60 border border-purple-100 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-purple-700 block">
                    Training Program Information
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-500">Selected Course:</span>{' '}
                      <strong className="text-slate-900">{viewItem.course || '—'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Preferred Mode:</span>{' '}
                      <strong className="text-slate-900">{viewItem.preferredMode || 'Classroom'}</strong>
                    </div>
                  </div>
                </div>
              )}

              {viewItem.categoryKey === 'quote' && (
                <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-100 space-y-1.5">
                  <span className="text-[10px] uppercase font-bold text-emerald-700 block">
                    Quotation Specifications
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <span className="text-slate-500">Service:</span>{' '}
                      <strong className="text-slate-900">{viewItem.serviceRequired || '—'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Estimated Budget:</span>{' '}
                      <strong className="text-slate-900">{viewItem.budget || 'Not specified'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Target Timeline:</span>{' '}
                      <strong className="text-slate-900">{viewItem.timeline || 'Flexible'}</strong>
                    </div>
                  </div>
                </div>
              )}

              {viewItem.categoryKey === 'internship' && (
                <div className="p-3 rounded-lg bg-blue-50/60 border border-blue-100 space-y-2">
                  <span className="text-[10px] uppercase font-bold text-blue-700 block">
                    Internship Candidate Profile
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-slate-500">Qualification:</span>{' '}
                      <strong className="text-slate-900">{viewItem.qualification || '—'}</strong>
                    </div>
                    <div>
                      <span className="text-slate-500">Graduation Year:</span>{' '}
                      <strong className="text-slate-900">{viewItem.graduationYear || '—'}</strong>
                    </div>
                    <div className="col-span-2">
                      <span className="text-slate-500">Skills:</span>{' '}
                      <strong className="text-slate-900">{viewItem.skills || '—'}</strong>
                    </div>
                  </div>

                  {viewItem.resumeUrl && (
                    <div className="pt-1">
                      <a
                        href={viewItem.resumeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 font-bold text-[#0B3D91] hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View / Download Resume &rarr;</span>
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Subject & Full Message */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Subject
                </span>
                <p className="font-bold text-slate-900 text-sm">
                  {viewItem.subject}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">
                  Complete Message / Requirement Description
                </span>
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed font-sans whitespace-pre-wrap">
                  {viewItem.message || 'No additional message was submitted with this record.'}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <a
                  href={`mailto:${viewItem.email}?subject=Regarding your inquiry at Aarnik Technology`}
                  className="px-3 py-1.5 rounded bg-[#0B3D91] hover:bg-[#082965] text-white text-xs font-bold shadow-2xs inline-flex items-center cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5 mr-1" />
                  <span>Send Email</span>
                </a>
                {viewItem.phone && viewItem.phone !== '—' && (
                  <a
                    href={`tel:${viewItem.phone}`}
                    className="px-3 py-1.5 rounded border border-slate-300 hover:bg-slate-200 text-slate-700 text-xs font-bold inline-flex items-center cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5 mr-1" />
                    <span>Call Phone</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="px-4 py-1.5 rounded border border-slate-300 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-md p-5 space-y-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center space-x-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Delete Inquiry Record
                </h3>
                <p className="text-xs text-slate-500">
                  Are you sure you want to remove this {deleteTarget.category} record?
                </p>
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 space-y-1">
              <div><strong>Name:</strong> {deleteTarget.name}</div>
              <div><strong>Email:</strong> {deleteTarget.email}</div>
              <div><strong>Subject:</strong> {deleteTarget.subject}</div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="px-3 py-1.5 rounded border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDeleteConfirm}
                className="px-3.5 py-1.5 rounded bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs font-bold shadow-2xs cursor-pointer disabled:opacity-50 inline-flex items-center"
              >
                {isDeleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
