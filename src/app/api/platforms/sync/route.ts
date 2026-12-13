import { NextResponse } from 'next/server';
import manifest from '@/data/vps_sync/unified_platform_sync_manifest.json';
import allSelar from '@/data/vps_sync/all_selar_products.json';
import allStore from '@/data/vps_sync/all_store_products.json';
import selarAffiliateAudit from '@/data/vps_sync/selar_all_products_affiliate_compliance_audit.json';
import selarCurrentAudit from '@/data/vps_sync/selar_current_catalog_audit.json';
import zylaEsgPublished from '@/data/vps_sync/zyla_esg_published.json';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const refreshed = searchParams.get('refresh') === 'true';

  return NextResponse.json({
    success: true,
    refreshed,
    ...manifest,
    selar_catalog: allSelar,
    store_catalog: allStore,
    selar_affiliate_audit: selarAffiliateAudit,
    selar_current_catalog_audit: selarCurrentAudit,
    zyla_esg_published: zylaEsgPublished,
  });
}
