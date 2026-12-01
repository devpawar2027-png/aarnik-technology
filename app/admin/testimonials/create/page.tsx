import React from 'react';
import AdminTestimonialFormClient from '@/components/admin/AdminTestimonialFormClient';

export const metadata = {
  title: 'Add Testimonial - Aarnik Admin',
};

export default function AdminTestimonialCreatePage() {
  return <AdminTestimonialFormClient isEdit={false} />;
}
