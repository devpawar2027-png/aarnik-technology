import { NextRequest, NextResponse } from 'next/server';
import { getAdminSessionInfo, verifySameOriginCsrf } from '@/lib/auth';
import { checkRateLimit, getClientIpFromHeaders } from '@/lib/media-storage';
import { uploadBufferFile } from '@/lib/uploads-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin upload rejected' }, { status: 403 });
  }

  const ip = getClientIpFromHeaders(req.headers);
  const limit = checkRateLimit(`uploads_binary:${ip}`, 40, 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, error: `Upload rate limit exceeded. Try again in ${limit.retryAfterSeconds}s.` },
      { status: 429 }
    );
  }

  try {
    const formData = await req.formData();
    const folderPath = String(formData.get('folderPath') || '/uploads');
    const visibility = String(formData.get('visibility') || 'public') === 'private' ? 'private' : 'public';
    const autoRenameDuplicate = formData.get('autoRenameDuplicate') === 'true' || formData.get('autoRenameDuplicate') === '1';
    const mode = String(formData.get('mode') || 'image').toLowerCase();
    const imageOnly = mode !== 'all' && formData.get('imageOnly') !== 'false' && formData.get('imageOnly') !== '0';

    const fileEntries = [
      ...formData.getAll('files'),
      ...formData.getAll('file'),
    ].filter((item): item is File => item instanceof File && item.size >= 0);

    if (fileEntries.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No files attached in multipart upload.' },
        { status: 400 }
      );
    }

    const uploaded: any[] = [];
    const errors: Array<{ filename: string; error: string }> = [];

    for (const file of fileEntries) {
      try {
        const arrayBuf = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuf);
        const saved = await uploadBufferFile({
          buffer,
          originalFilename: file.name,
          mimeType: file.type,
          folderPath,
          visibility,
          uploadedBy: session.email,
          autoRenameDuplicate,
          imageOnly,
        });
        uploaded.push(saved);
      } catch (fileErr: any) {
        errors.push({
          filename: file.name,
          error: fileErr?.message || 'Upload validation failed',
        });
      }
    }

    if (uploaded.length === 0 && errors.length > 0) {
      const firstErr = errors[0].error;
      const status = firstErr.toLowerCase().includes('already exists') ? 409 : 400;
      return NextResponse.json(
        { success: false, error: firstErr, errors },
        { status }
      );
    }

    return NextResponse.json(
      {
        success: true,
        files: uploaded,
        file: uploaded[0],
        errors,
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Multipart upload failed' },
      { status: 500 }
    );
  }
}
