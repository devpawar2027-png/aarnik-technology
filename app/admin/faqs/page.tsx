import React from 'react';
import AdminModuleTemplate from '@/components/admin/AdminModuleTemplate';

export const metadata = {
  title: 'FAQs Manager - Aarnik Admin',
};

const INITIAL_FAQS = [
  { id: 1, name: 'What is the duration of technical internships?', subtitle: 'Programs range from 3 months to 6 months with live industry client projects', category: 'Internships', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 2, name: 'Do you offer paid internships with stipend?', subtitle: 'Yes, performance-based and fixed stipend programs are awarded based on technical evaluation', category: 'Internships', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 3, name: 'What technologies are used for enterprise software?', subtitle: 'Next.js, Node.js, Python/Django, Laravel, Flutter, React Native, AWS cloud microservices', category: 'Services', status: 'Active', updatedAt: '04 Nov 2026' },
  { id: 4, name: 'How quickly can project quotation be delivered?', subtitle: 'Our technical solutions architects provide a comprehensive roadmap and proposal within 24 hours', category: 'Services', status: 'Active', updatedAt: '04 Nov 2026' },
];

export default function AdminFAQsPage() {
  return (
    <AdminModuleTemplate
      moduleName="FAQ Question"
      section="Pages"
      description="Manage frequently asked questions, customer support knowledge base, and answers."
      initialRecords={INITIAL_FAQS}
      primaryButtonLabel="+ Add FAQ"
    />
  );
}

