import React from 'react';
import { getTestimonialsAdmin } from '@/lib/management-service-phase2';
import AdminTestimonialsManager from '@/components/admin/AdminTestimonialsManager';

export const metadata = {
  title: 'Testimonial Management - Aarnik Admin',
};

export default async function AdminTestimonialsPage() {
  const testimonials = await getTestimonialsAdmin();
  return <AdminTestimonialsManager initialTestimonials={testimonials} />;
}
