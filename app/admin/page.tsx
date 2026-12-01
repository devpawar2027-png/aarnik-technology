import React from 'react';
import CorporateDashboard from '@/components/admin/CorporateDashboard';
import {
  getCorporateDashboardData,
  getAllContactEnquiries,
  getAllQuoteRequests,
  getAllJobApplications,
  getBlogPosts,
  getProducts,
} from '@/lib/db';
import {
  getAllInternshipsAdmin,
  getAllInternshipApplications,
} from '@/lib/internship-service';
import { initialTrainingGallery, initialTrainingCourses } from '@/lib/training-data';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Executive Overview & Dashboard - Aarnik Admin',
};

export default async function AdminDashboardPage() {
  const [
    data,
    contactEnquiries,
    quoteRequests,
    jobApplications,
    internshipApplications,
    blogPosts,
    products,
    internships,
  ] = await Promise.all([
    getCorporateDashboardData(),
    getAllContactEnquiries(),
    getAllQuoteRequests(),
    getAllJobApplications(),
    getAllInternshipApplications(),
    getBlogPosts(),
    getProducts(),
    getAllInternshipsAdmin(),
  ]);

  return (
    <CorporateDashboard
      stats={data.stats}
      activities={data.activities}
      serviceCategories={data.serviceCategories}
      monthlyTrends={data.monthlyTrends}
      popularServices={data.popularServices}
      contactEnquiries={contactEnquiries}
      quoteRequests={quoteRequests}
      jobApplications={jobApplications}
      internshipApplications={internshipApplications}
      blogPosts={blogPosts}
      products={products}
      galleryItems={initialTrainingGallery}
      totalCourses={initialTrainingCourses.length}
    />
  );
}
