import { NextResponse, type NextRequest } from 'next/server';
import { requireMember } from '@/lib/auth';

export const dynamic = 'force-dynamic';
const VERSION = '1.5.1';

/** AT Tools setup: a site account first (sign-up, then back to the AT Tools page), then the file */
export async function GET(req: NextRequest) {
  await requireMember('/at-tools');
  return NextResponse.redirect(new URL(`/at-tools/AT-Tools-Setup-${VERSION}.exe`, req.url));
}
