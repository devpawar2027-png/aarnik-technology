import { NextRequest, NextResponse } from 'next/server';
import { getAdminSessionInfo, verifySameOriginCsrf } from '@/lib/auth';
import { readStorageObject } from '@/lib/media-storage';
import {
  copyFile,
  copyFolder,
  deleteFile,
  deleteFolder,
  findFileReferences,
  getFileById,
  getFolderDetails,
  moveFile,
  moveFolder,
  renameFile,
  renameFolder,
  replaceFileContent,
} from '@/lib/uploads-service';

export const dynamic = 'force-dynamic';

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(req: NextRequest, { params }: RouteProps) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const download = searchParams.get('download') === '1' || searchParams.get('download') === 'true';

  try {
    if (id.startsWith('fld_')) {
      const details = await getFolderDetails(id);
      return NextResponse.json({ success: true, type: 'folder', ...details });
    }

    const file = await getFileById(id);
    if (!file) {
      return NextResponse.json({ success: false, error: 'File not found' }, { status: 404 });
    }

    if (download) {
      const bytes = await readStorageObject(file.storageDriver, file.storageKey);
      if (!bytes) {
        return NextResponse.json({ success: false, error: 'File binary unavailable in storage' }, { status: 404 });
      }
      const safeName = file.displayName.replace(/["\r\n]/g, '');
      return new NextResponse(new Uint8Array(bytes), {
        status: 200,
        headers: {
          'Content-Type': file.mimeType || 'application/octet-stream',
          'Content-Length': String(bytes.length),
          'Content-Disposition': `attachment; filename="${safeName}"`,
          'X-Content-Type-Options': 'nosniff',
          'Cache-Control': 'private, no-store',
        },
      });
    }

    const references = await findFileReferences(file);
    return NextResponse.json({ success: true, type: 'file', file, references });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed fetching item details' }, { status: 404 });
  }
}

export async function PATCH(req: NextRequest, { params }: RouteProps) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  const { id } = await params;

  try {
    const body = await req.json();
    const { action } = body;

    if (id.startsWith('fld_')) {
      if (action === 'rename') {
        const updated = await renameFolder({ folderId: id, newName: String(body.newName || '') });
        return NextResponse.json({ success: true, folder: updated });
      }
      if (action === 'move') {
        const updated = await moveFolder({ folderId: id, targetParentPath: String(body.targetPath || '/uploads') });
        return NextResponse.json({ success: true, folder: updated });
      }
      if (action === 'copy') {
        const copied = await copyFolder({
          folderId: id,
          targetParentPath: String(body.targetPath || '/uploads'),
          copiedBy: session.email,
        });
        return NextResponse.json({ success: true, folder: copied }, { status: 201 });
      }
      return NextResponse.json({ success: false, error: 'Invalid folder action' }, { status: 400 });
    }

    if (action === 'rename') {
      const updated = await renameFile({ fileId: id, newName: String(body.newName || '') });
      return NextResponse.json({ success: true, file: updated });
    }
    if (action === 'move') {
      const updated = await moveFile({ fileId: id, targetFolderPath: String(body.targetPath || '/uploads') });
      return NextResponse.json({ success: true, file: updated });
    }
    if (action === 'copy') {
      const copied = await copyFile({
        fileId: id,
        targetFolderPath: String(body.targetPath || '/uploads'),
        copiedBy: session.email,
      });
      return NextResponse.json({ success: true, file: copied }, { status: 201 });
    }

    return NextResponse.json({ success: false, error: 'Invalid file action' }, { status: 400 });
  } catch (err: any) {
    const msg = err?.message || 'Operation failed';
    const status = msg.toLowerCase().includes('already exists') ? 409 : 400;
    return NextResponse.json({ success: false, error: msg }, { status });
  }
}

export async function PUT(req: NextRequest, { params }: RouteProps) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  const { id } = await params;
  if (id.startsWith('fld_')) {
    return NextResponse.json({ success: false, error: 'Folders cannot be replaced with file binary content' }, { status: 400 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ success: false, error: 'Replacement file is required' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const updated = await replaceFileContent({
      fileId: id,
      buffer,
      originalFilename: file.name,
      mimeType: file.type,
      uploadedBy: session.email,
    });

    return NextResponse.json({ success: true, file: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed replacing file' }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteProps) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  const { id } = await params;
  const { searchParams } = new URL(req.url);
  const force = searchParams.get('force') === '1' || searchParams.get('force') === 'true';

  try {
    if (id.startsWith('fld_')) {
      const res = await deleteFolder({ folderId: id, force });
      if (!res.success) {
        return NextResponse.json({ ...res, success: false }, { status: 409 });
      }
      return NextResponse.json({ success: true });
    }

    const res = await deleteFile({ fileId: id, force });
    if (!res.success) {
      return NextResponse.json({ ...res, success: false }, { status: res.inUse ? 409 : 400 });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Delete failed' }, { status: 500 });
  }
}
