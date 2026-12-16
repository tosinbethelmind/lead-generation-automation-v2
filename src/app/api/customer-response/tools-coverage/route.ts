import { NextResponse } from 'next/server';
import toolsCoverageCache from '@/data/vps_sync/customer_management/tools_coverage_cache.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    coverage: toolsCoverageCache,
  });
}
