import React from 'react';
import { getFileManagerContent } from '@/lib/management-service-phase2';
import AdminFileManagerClient from '@/components/admin/AdminFileManagerClient';

export const metadata = {
  title: 'Uploads Directory - Aarnik Admin',
};

export default async function AdminUploadDirectoryPage() {
  const content = await getFileManagerContent('/uploads');

  return (
    <AdminFileManagerClient
      initialFolders={content.folders}
      initialFiles={content.files}
      initialBreadcrumb={content.breadcrumb}
    />
  );
}
