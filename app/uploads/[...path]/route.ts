import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/auth';
import { getFileByPublicPath } from '@/lib/uploads-service';
import { getCanonicalMimeType, readStorageObject } from '@/lib/media-storage';
import path from 'path';

export const dynamic = 'force-dynamic';

interface RouteProps {
  params: Promise<{ path: string[] }>;
}

export async function GET(_req: NextRequest, { params }: RouteProps) {
  const { path: segments } = await params;
  if (!segments || segments.length === 0) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const joined = segments.join('/');
  if (joined.includes('..') || joined.includes('\0')) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const publicUrlPath = `/uploads/${joined}`;
  const catalogFile = await getFileByPublicPath(publicUrlPath);

  if (catalogFile) {
    if (catalogFile.visibility === 'private') {
      const isAuth = await verifyAdminSession();
      if (!isAuth) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
    }
    const bytes = await readStorageObject(catalogFile.storageDriver, catalogFile.storageKey);
    if (bytes) {
      const headers: Record<string, string> = {
        'Content-Type': catalogFile.mimeType || 'application/octet-stream',
        'Content-Length': String(bytes.length),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=86400',
      };
      if (catalogFile.extension?.toLowerCase() === 'svg') {
        headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
      }
      return new NextResponse(new Uint8Array(bytes), { status: 200, headers });
    }
  }

  // Fallback direct persistent storage lookup for legacy /uploads/<rel> keys
  const directBytes = await readStorageObject('local', joined);
  if (directBytes) {
    const ext = path.extname(joined).replace('.', '').toLowerCase();
    return new NextResponse(new Uint8Array(directBytes), {
      status: 200,
      headers: {
        'Content-Type': getCanonicalMimeType(ext),
        'Content-Length': String(directBytes.length),
        'X-Content-Type-Options': 'nosniff',
        'Cache-Control': 'public, max-age=86400',
      },
    });
  }

  return NextResponse.json({ error: 'File not found' }, { status: 404 });
}
