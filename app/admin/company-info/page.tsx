import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';
import { getCompanyInformation } from '@/lib/db';

export const metadata = {
  title: 'Company Information & About - Aarnik Admin',
};

export default async function AdminCompanyInfoPage() {
  const company = await getCompanyInformation();

  const records = [
    { id: 1, name: 'Tagline', subtitle: company.tagline, category: 'Branding', status: 'Active', updatedAt: '04 Nov 2026' },
    { id: 2, name: 'About Headline', subtitle: company.aboutHeading, category: 'Overview', status: 'Active', updatedAt: '04 Nov 2026' },
    { id: 3, name: 'Corporate Mission', subtitle: company.missionHeading, category: 'Mission', status: 'Active', updatedAt: '04 Nov 2026' },
    { id: 4, name: 'Corporate Vision', subtitle: company.visionHeading, category: 'Vision', status: 'Active', updatedAt: '04 Nov 2026' },
    { id: 5, name: 'Experience & Metrics', subtitle: `${company.yearsExperience} Years Exp, ${company.projectsDelivered}+ Projects, ${company.happyClients}+ Clients`, category: 'Counters', status: 'Active', updatedAt: '04 Nov 2026' },
  ];

  return (
    <AdminModuleTemplate
      moduleName="Company About Detail"
      section="Pages"
      description="Manage corporate about section, mission, vision statements, and executive company credentials."
      initialRecords={records}
      primaryButtonLabel="+ Add Detail"
    />
  );
}

