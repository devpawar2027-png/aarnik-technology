import { NextRequest, NextResponse } from 'next/server';
import { getAdminSessionInfo, verifySameOriginCsrf } from '@/lib/auth';
import {
  createFolder,
  deleteFile,
  deleteFolder,
  listAllFoldersFlat,
  listDirectory,
  scanAndIndexExistingAssets,
  type FilterOption,
  type SortOption,
} from '@/lib/uploads-service';
import { checkRateLimit, getClientIpFromHeaders } from '@/lib/media-storage';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    if (searchParams.get('allFolders') === '1') {
      const folders = await listAllFoldersFlat();
      return NextResponse.json({ success: true, folders });
    }

    const dirPath = searchParams.get('path') || '/uploads';
    const search = searchParams.get('search') || '';
    const globalSearch = searchParams.get('globalSearch') === '1' || searchParams.get('globalSearch') === 'true';
    const sortBy = (searchParams.get('sortBy') || 'name_asc') as SortOption;
    const filterType = (searchParams.get('filterType') || 'all') as FilterOption;

    const result = await listDirectory({
      path: dirPath,
      search,
      globalSearch,
      sortBy,
      filterType,
    });

    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed to read uploads directory' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  const ip = getClientIpFromHeaders(req.headers);
  const limit = checkRateLimit(`uploads_write:${ip}`, 60, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, error: `Too many requests. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const { action } = body;

    if (action === 'create_folder') {
      if (!body.name || !String(body.name).trim()) {
        return NextResponse.json({ success: false, error: 'Folder name is required' }, { status: 400 });
      }
      const newFolder = await createFolder({
        name: String(body.name),
        parentPath: body.parentPath || '/uploads',
        createdBy: session.email,
      });
      return NextResponse.json({ success: true, folder: newFolder }, { status: 201 });
    }

    if (action === 'migrate_assets') {
      const dryRun = body.dryRun !== false;
      const report = await scanAndIndexExistingAssets({ dryRun });
      return NextResponse.json({ success: true, report });
    }

    return NextResponse.json({ success: false, error: 'Unsupported action' }, { status: 400 });
  } catch (err: any) {
    const msg = err?.message || 'Operation failed';
    const status = msg.toLowerCase().includes('already exists') ? 409 : 400;
    return NextResponse.json({ success: false, error: msg }, { status });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    const force = searchParams.get('force') === '1' || searchParams.get('force') === 'true';

    if (!id) {
      return NextResponse.json({ success: false, error: 'Item ID is required' }, { status: 400 });
    }

    if (id.startsWith('fld_')) {
      const res = await deleteFolder({ folderId: id, force });
      if (!res.success) {
        const status = res.blockedByReferences ? 409 : res.requiresConfirmation ? 409 : 400;
        return NextResponse.json({ ...res, success: false }, { status });
      }
      return NextResponse.json({ success: true });
    }

    const res = await deleteFile({ fileId: id, force });
    if (!res.success) {
      const status = res.inUse ? 409 : 400;
      return NextResponse.json({ ...res, success: false }, { status });
    }
    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Delete operation failed' },
      { status: 500 }
    );
  }
}
