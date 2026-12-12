import { NextResponse } from 'next/server';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    total: syncedCatalog.catalog.length,
    canonical_links: syncedCatalog.canonical_links,
    products: syncedCatalog.catalog,
  });
}
