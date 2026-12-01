import React from 'react';
import AdminPortfolioManager from '@/components/admin/AdminPortfolioManager';
import { getPortfolioProjectsAdmin, getPortfolioCategoriesAdmin } from '@/lib/management-service';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Portfolio - Aarnik Admin',
};

export default async function AdminPortfolioPage() {
  const [projects, categories] = await Promise.all([
    getPortfolioProjectsAdmin(),
    getPortfolioCategoriesAdmin(),
  ]);

  return <AdminPortfolioManager initialProjects={projects} categories={categories} />;
}
