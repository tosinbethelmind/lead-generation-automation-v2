import { NextResponse } from 'next/server';
import blogProducts from '@/data/vps_sync/blog_products.json';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';
import { MASTER_PAYOUT } from '@/data/monetizationCatalog';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    payout: MASTER_PAYOUT,
    canonical_links: syncedCatalog.canonical_links,
    flagship_cleantech: {
      name: '2026 Commercial CleanTech & Energy Decision Makers Vault',
      price_ngn: '₦650,000',
      price_usd: '$499',
      selar_url: 'https://selar.com/7f767345z8',
      gumroad_url: 'https://bethelmind.gumroad.com/l/szhrhy',
    },
    products: blogProducts.products,
    total_viable_products: blogProducts.products.length,
    synced_catalog_count: syncedCatalog.catalog.length,
  });
}
