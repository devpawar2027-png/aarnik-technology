import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import {
  getFileManagerContent,
  createFileManagerFolder,
  uploadFileManagerFile,
  deleteFileManagerItem,
} from '@/lib/management-service-phase2';

export async function GET(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const path = searchParams.get('path') || '/uploads';

  const content = await getFileManagerContent(path);
  return NextResponse.json({ success: true, ...content });
}

export async function POST(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { action } = body;

    if (action === 'create_folder') {
      if (!body.name || !body.name.trim()) {
        return NextResponse.json({ success: false, error: 'Folder name is required' }, { status: 400 });
      }
      const newFolder = await createFileManagerFolder(body.name, body.parentPath || '/uploads');
      return NextResponse.json({ success: true, folder: newFolder }, { status: 201 });
    }

    if (action === 'upload_file') {
      if (!body.name || !body.name.trim()) {
        return NextResponse.json({ success: false, error: 'File name is required' }, { status: 400 });
      }
      const newFile = await uploadFileManagerFile({
        name: body.name.trim(),
        folderPath: body.folderPath || '/uploads',
        url: body.url,
        size: body.size,
        mimeType: body.mimeType,
      });
      return NextResponse.json({ success: true, file: newFile }, { status: 201 });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Operation failed' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const isAuth = await verifyAdminSession();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return NextResponse.json({ success: false, error: 'Item ID is required' }, { status: 400 });
  }

  const res = await deleteFileManagerItem(id);
  if (!res.success) {
    return NextResponse.json({ success: false, error: res.error || 'Failed to delete' }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
