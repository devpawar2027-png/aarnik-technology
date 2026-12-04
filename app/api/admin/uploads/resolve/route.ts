import { NextRequest, NextResponse } from 'next/server';
import { getAdminSessionInfo, verifySameOriginCsrf } from '@/lib/auth';
import { resolveImagesAndSync } from '@/lib/uploads-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  if (!(await verifySameOriginCsrf(req))) {
    return NextResponse.json({ success: false, error: 'Cross-origin request blocked' }, { status: 403 });
  }

  try {
    const result = await resolveImagesAndSync();
    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Failed resolving images.' },
      { status: 500 }
    );
  }
}
