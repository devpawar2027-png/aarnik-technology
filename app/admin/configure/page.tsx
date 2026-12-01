import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';

export const metadata = {
  title: 'System Configuration - Aarnik Admin',
};

const INITIAL_CONFIG = [
  { id: 1, name: 'Database Engine', subtitle: 'MySQL 8.0 with Prisma ORM Connection Pooling', category: 'Infrastructure', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 2, name: 'Email Gateway (SMTP)', subtitle: 'Transactional email notification relay for enquiries and applications', category: 'Communications', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 3, name: 'Image Compression & Uploads', subtitle: 'Client-side WebP canvas optimization & /uploads storage', category: 'Media', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 4, name: 'Security & Cookie Sessions', subtitle: 'HttpOnly secure JWT token authentication with 7-day expiry', category: 'Security', status: 'Active', updatedAt: '04 Nov 2026' },
];

export default function AdminConfigurePage() {
  return (
    <AdminModuleTemplate
      moduleName="System Configuration"
      section="Configure"
      description="Manage application parameters, API keys, SMTP mail relays, and server-side configurations."
      initialRecords={INITIAL_CONFIG}
      primaryButtonLabel="+ Add Setting"
    />
  );
}

