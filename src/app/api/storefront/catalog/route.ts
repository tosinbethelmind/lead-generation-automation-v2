import { NextResponse } from 'next/server';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';
import allSelar from '@/data/vps_sync/all_selar_products.json';
import allStore from '@/data/vps_sync/all_store_products.json';

export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json({
    success: true,
    ...syncedCatalog,
    flagship: {
      name: '2026 Commercial CleanTech & Energy Decision Makers Vault (M&A Edition)',
      price_ngn: '₦650,000 NGN',
      price_usd: '$499 USD',
      selar_url: 'https://selar.com/7f767345z8',
      gumroad_url: 'https://bethelmind.gumroad.com/l/szhrhy',
    },
    selar_products: allSelar,
    store_products: allStore,
  });
}
