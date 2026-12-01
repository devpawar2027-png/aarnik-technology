import React from 'react';
import { getSocialMediaSettings } from '@/lib/management-service-phase3';
import AdminSocialMediaClient from '@/components/admin/AdminSocialMediaClient';

export const metadata = {
  title: 'Edit Social Media - Aarnik Admin',
};

export default async function AdminSocialMediaPage() {
  const settings = await getSocialMediaSettings();
  return <AdminSocialMediaClient initialSettings={settings} />;
}
