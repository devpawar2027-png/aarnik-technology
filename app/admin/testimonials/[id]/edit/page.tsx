import React from 'react';
import { notFound } from 'next/navigation';
import { getTestimonialById } from '@/lib/management-service-phase2';
import AdminTestimonialFormClient from '@/components/admin/AdminTestimonialFormClient';

export const metadata = {
  title: 'Edit Testimonial - Aarnik Admin',
};

export default async function AdminTestimonialEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  const testimonial = await getTestimonialById(id);

  if (!testimonial) {
    notFound();
  }

  return <AdminTestimonialFormClient initialTestimonial={testimonial} isEdit={true} />;
}
