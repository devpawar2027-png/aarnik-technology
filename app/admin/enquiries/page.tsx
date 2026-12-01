import React from 'react';
import AdminInquiryHub, { InquiryCategory } from '@/components/admin/AdminInquiryHub';
import {
  getAllContactEnquiries,
  getAllQuoteRequests,
  getAllJobApplications,
} from '@/lib/db';
import { getAllInternshipApplications } from '@/lib/internship-service';
import { getTrainingInquiries } from '@/lib/training-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Inquiry Management System - Aarnik Admin',
};

interface AdminEnquiriesPageProps {
  searchParams?: Promise<{ type?: string }>;
}

export default async function AdminEnquiriesPage({ searchParams }: AdminEnquiriesPageProps) {
  const resolvedParams = searchParams ? await searchParams : {};
  const rawType = resolvedParams?.type?.toLowerCase() || 'all';

  // Map route param to InquiryCategory
  let defaultCategory: InquiryCategory = 'all';
  let pageTitle = 'All Inquiries Hub';
  let pageSubtitle = 'Centralized multi-category incoming customer leads, student counseling, and quotation requests.';

  if (rawType === 'service') {
    defaultCategory = 'service';
    pageTitle = 'Service Inquiries';
    pageSubtitle = 'Client requests and inbound messages regarding custom software, mobile app, and cloud engineering services.';
  } else if (rawType === 'quote') {
    defaultCategory = 'quote';
    pageTitle = 'Free Quote Inquiries';
    pageSubtitle = 'Detailed project estimate requests, enterprise budgets, and project scope submissions.';
  } else if (rawType === 'training') {
    defaultCategory = 'training';
    pageTitle = 'Training Course Inquiries';
    pageSubtitle = 'Student admissions, career counseling, and IT training course enrollment requests.';
  } else if (rawType === 'internship') {
    defaultCategory = 'internship';
    pageTitle = 'Internship Inquiries';
    pageSubtitle = 'Technical internship applicant profiles, college credentials, and candidate submissions.';
  }

  // Fetch real MySQL / Application data concurrently across all sources
  const [
    contactEnquiries,
    quoteRequests,
    jobApplications,
    internshipApplications,
    trainingInquiries,
  ] = await Promise.all([
    getAllContactEnquiries(),
    getAllQuoteRequests(),
    getAllJobApplications(),
    getAllInternshipApplications(),
    getTrainingInquiries(),
  ]);

  return (
    <AdminInquiryHub
      initialContactEnquiries={contactEnquiries}
      initialQuoteRequests={quoteRequests}
      initialTrainingInquiries={trainingInquiries}
      initialInternshipApplications={internshipApplications}
      initialJobApplications={jobApplications}
      defaultCategory={defaultCategory}
      pageTitle={pageTitle}
      pageSubtitle={pageSubtitle}
    />
  );
}
