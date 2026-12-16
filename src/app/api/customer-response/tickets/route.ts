import { NextResponse } from 'next/server';
import dailySyncState from '@/data/vps_sync/customer_management/daily_sync_state.json';
import replyDemoReport from '@/data/vps_sync/customer_management/reply_demonstration_report.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    metrics: {
      total_scenarios: replyDemoReport.total_scenarios,
      platforms_covered: replyDemoReport.platforms_covered,
      catalog_products_count: dailySyncState.catalog_products_count,
      verified_links_count: dailySyncState.verified_links_count,
      playbooks_count: dailySyncState.playbooks_count,
    },
    tickets: replyDemoReport.demonstrations || [],
  });
}
