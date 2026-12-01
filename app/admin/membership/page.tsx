import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';

export const metadata = {
  title: 'Membership Manager - Aarnik Admin',
};

const INITIAL_MEMBERSHIPS = [
  { id: 1, name: 'Enterprise Corporate Retainer', subtitle: 'Dedicated full-time engineering pod & 24/7 SLA maintenance', category: 'Corporate', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 2, name: 'Startup Growth Partnership', subtitle: 'MVP engineering, cloud credits, and technical architecture advisory', category: 'Startup', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 3, name: 'Alumni Network Lifetime Pass', subtitle: 'Internship graduates career mentorship and job placement network', category: 'Alumni', status: 'Active', updatedAt: '04 Nov 2026' },
];

export default function AdminMembershipPage() {
  return (
    <AdminModuleTemplate
      moduleName="Membership Plan"
      section="Membership"
      description="Manage corporate retainer plans, startup partnerships, and student alumni network privileges."
      initialRecords={INITIAL_MEMBERSHIPS}
      primaryButtonLabel="+ Create Plan"
    />
  );
}

