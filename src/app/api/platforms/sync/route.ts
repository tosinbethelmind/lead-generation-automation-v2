import { NextResponse } from 'next/server';
import manifest from '@/data/vps_sync/unified_platform_sync_manifest.json';
import allSelar from '@/data/vps_sync/all_selar_products.json';
import allStore from '@/data/vps_sync/all_store_products.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    ...manifest,
    selar_catalog: allSelar,
    store_catalog: allStore,
  });
}
