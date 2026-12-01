import React from 'react';
import AdminOurAppFormClient from '@/components/admin/AdminOurAppFormClient';

export const metadata = {
  title: 'Register Mobile Application - Aarnik Admin',
};

export default function AdminOurAppCreatePage() {
  return <AdminOurAppFormClient isEdit={false} />;
}
