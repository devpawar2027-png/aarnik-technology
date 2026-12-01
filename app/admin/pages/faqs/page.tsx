import React from 'react';
import { getGlobalFAQsAdmin } from '@/lib/management-service-phase2';
import AdminGlobalFAQsManager from '@/components/admin/AdminGlobalFAQsManager';

export const metadata = {
  title: "FAQ's Management - Aarnik Admin",
};

export default async function AdminGlobalFAQsPage() {
  const faqs = await getGlobalFAQsAdmin('For All');
  return <AdminGlobalFAQsManager initialFaqs={faqs} />;
}
