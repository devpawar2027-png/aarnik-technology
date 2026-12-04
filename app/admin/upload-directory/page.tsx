import React from 'react';
import { listDirectory } from '@/lib/uploads-service';
import AdminFileManagerClient from '@/components/admin/AdminFileManagerClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Uploads Directory - Aarnik Admin',
};

export default async function AdminUploadDirectoryPage() {
  const content = await listDirectory({ path: '/uploads' });

  return (
    <AdminFileManagerClient
      initialData={content}
    />
  );
}
