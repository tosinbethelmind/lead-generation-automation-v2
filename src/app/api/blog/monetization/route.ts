import { NextResponse } from 'next/server';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';
import { MONETIZATION_PRODUCTS, MASTER_PAYOUT } from '@/data/monetizationCatalog';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    payout: MASTER_PAYOUT,
    canonical_links: syncedCatalog.canonical_links,
    flagship_cleantech: {
      name: '2026 Commercial CleanTech Decision Makers Vault',
      price_ngn: '₦650,000 NGN',
      price_usd: '$499 USD',
      selar_url: 'https://selar.com/7f767345z8',
      gumroad_url: 'https://bethelmind.gumroad.com/l/szhrhy',
    },
    monetization_products: MONETIZATION_PRODUCTS,
    synced_catalog_count: syncedCatalog.catalog.length,
  });
}
