import { NextRequest, NextResponse } from 'next/server';
import { getAdminSessionInfo, verifySameOriginCsrf } from '@/lib/auth';
import { scanAndIndexExistingAssets } from '@/lib/uploads-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSessionInfo();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const report = await scanAndIndexExistingAssets({ dryRun: true });
    return NextResponse.json({ success: true, report });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Dry run failed' }, { status: 500 });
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

  try {
    const report = await scanAndIndexExistingAssets({ dryRun: false });
    return NextResponse.json({ success: true, report });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Migration indexing failed' }, { status: 500 });
  }
}
