import { NextResponse } from 'next/server';
import blogProducts from '@/data/vps_sync/blog_products.json';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    status: 'ok',
    total: blogProducts.products.length,
    canonical_links: syncedCatalog.canonical_links,
    products: blogProducts.products,
  });
}
