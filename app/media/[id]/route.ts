import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getFileById } from '@/lib/uploads-service';
import { readStorageObject } from '@/lib/media-storage';

export const dynamic = 'force-dynamic';

interface RouteProps {
  params: Promise<{ id: string }>;
}

const INLINE_PREVIEW_EXTENSIONS = new Set([
  'jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'ico', 'avif',
  'pdf', 'mp4', 'webm', 'mov', 'm4v', 'txt',
]);

export async function GET(req: NextRequest, { params }: RouteProps) {
  const { id } = await params;
  const cleanId = String(id || '').trim();
  if (!cleanId || !/^[a-zA-Z0-9_-]+$/.test(cleanId)) {
    return NextResponse.json({ error: 'Invalid media identifier' }, { status: 400 });
  }

  const file = await getFileById(cleanId);
  if (!file) {
    return NextResponse.json({ error: 'Media file not found' }, { status: 404 });
  }

  if (file.visibility === 'private') {
    const isAuth = await verifyAdminSession();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const bytes = await readStorageObject(file.storageDriver, file.storageKey);
  if (!bytes) {
    return NextResponse.json({ error: 'File contents unavailable in storage' }, { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const forceDownload = searchParams.get('download') === '1' || searchParams.get('download') === 'true';
  const ext = (file.extension || '').toLowerCase();
  const canInline = INLINE_PREVIEW_EXTENSIONS.has(ext) && !forceDownload;
  const safeName = file.displayName.replace(/["\r\n]/g, '');

  const headers: Record<string, string> = {
    'Content-Type': file.mimeType || 'application/octet-stream',
    'Content-Length': String(bytes.length),
    'X-Content-Type-Options': 'nosniff',
    'Content-Disposition': canInline
      ? `inline; filename="${safeName}"`
      : `attachment; filename="${safeName}"`,
    'Cache-Control':
      file.visibility === 'private'
        ? 'private, no-store'
        : 'public, max-age=3600, stale-while-revalidate=86400',
  };

  if (file.checksum) {
    headers.ETag = `"${file.checksum}"`;
  }

  if (ext === 'svg') {
    headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
  }

  return new NextResponse(new Uint8Array(bytes), { status: 200, headers });
}
