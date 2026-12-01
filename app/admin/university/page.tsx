import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';

export const metadata = {
  title: 'University Tie-ups - Aarnik Admin',
};

const INITIAL_UNIVERSITIES = [
  { id: 1, name: 'Gujarat Technological University (GTU)', subtitle: 'Authorized MoU for student industrial internships & final year projects', category: 'Affiliations', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 2, name: 'Nirma University Tech Institute', subtitle: 'Campus recruitment and live client project training partnership', category: 'Affiliations', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 3, name: 'Dharmsinh Desai University (DDU)', subtitle: 'Campus placement drive & computer engineering winter internships', category: 'Affiliations', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 4, name: 'Charusat University', subtitle: 'Technical workshops, cloud architecture guest lectures, and placement partnership', category: 'Affiliations', status: 'Active', updatedAt: '04 Nov 2026' },
];

export default function AdminUniversityPage() {
  return (
    <AdminModuleTemplate
      moduleName="University Partner"
      section="Pages"
      description="Manage collegiate academic tie-ups, university campus MoUs, and technical faculty partnerships."
      initialRecords={INITIAL_UNIVERSITIES}
      primaryButtonLabel="+ Add University"
    />
  );
}

