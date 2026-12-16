import { NextResponse } from 'next/server';
import dailySyncState from '@/data/vps_sync/customer_management/daily_sync_state.json';
import extensionSyncManifest from '@/data/vps_sync/customer_management/extension_sync_manifest.json';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json({
    status: 'success',
    sync: dailySyncState,
    extension_sync: extensionSyncManifest,
  });
}
