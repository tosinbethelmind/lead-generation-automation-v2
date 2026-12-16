import { NextResponse } from 'next/server';
import replyDemoReport from '@/data/vps_sync/customer_management/reply_demonstration_report.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    data: replyDemoReport,
  });
}
