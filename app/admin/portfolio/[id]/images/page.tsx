import React from 'react';
import { notFound } from 'next/navigation';
import AdminPortfolioImagesClient from '@/components/admin/AdminPortfolioImagesClient';
import { getPortfolioProjectById } from '@/lib/management-service';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Portfolio Gallery - Aarnik Admin',
};

export default async function PortfolioImagesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolved = await params;
  const id = parseInt(resolved.id, 10);
  if (isNaN(id)) return notFound();

  const project = await getPortfolioProjectById(id);
  if (!project) return notFound();

  return <AdminPortfolioImagesClient project={project} />;
}
