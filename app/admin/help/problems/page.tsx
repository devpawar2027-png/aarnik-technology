import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';

export const metadata = {
  title: 'Reported Problems & Support - Aarnik Admin',
};

const INITIAL_PROBLEMS = [
  { id: 1, name: 'Student Portal Login Assistance', subtitle: 'Reported by candidate needing password reset for assessment module', category: 'Support Ticket', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 2, name: 'Resume Upload File Format Inquiry', subtitle: 'Guidance requested for uploading portfolio ZIP and large PDFs', category: 'Admissions Support', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 3, name: 'Quote Form Submission Confirmation', subtitle: 'Client verification of enterprise RFP proposal receipt', category: 'Client Operations', status: 'Active', updatedAt: '04 Nov 2026' },
];

export default function AdminHelpProblemsPage() {
  return (
    <AdminModuleTemplate
      moduleName="Help Problem / Ticket"
      section="Help & Support"
      description="Track and resolve customer support tickets, student portal assistance requests, and system issues."
      initialRecords={INITIAL_PROBLEMS}
      primaryButtonLabel="+ Log Problem Ticket"
    />
  );
}

