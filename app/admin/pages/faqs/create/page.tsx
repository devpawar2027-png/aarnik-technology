import React from 'react';
import AdminGlobalFAQFormClient from '@/components/admin/AdminGlobalFAQFormClient';

export const metadata = {
  title: 'Add FAQ Question - Aarnik Admin',
};

export default function AdminGlobalFAQCreatePage() {
  return <AdminGlobalFAQFormClient isEdit={false} />;
}
