import { NextResponse } from 'next/server';
import syncedCatalog from '@/data/vps_sync/synced_catalog.json';
import toolsCoverageCache from '@/data/vps_sync/customer_management/tools_coverage_cache.json';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const incomingMessage = String(body.incoming_message || '').trim();
    const customerName = String(body.customer_name || 'Valued Customer').trim();
    const platform = String(body.platform || 'web').trim();

    const q = incomingMessage.toLowerCase();
    const matchedCatalog = (syncedCatalog.catalog || []).find((item) =>
      q.split(/\s+/).some((w) => w.length > 3 && item.title.toLowerCase().includes(w))
    );

    const recommendedUrl =
      matchedCatalog?.selar_url ||
      matchedCatalog?.gumroad_url ||
      syncedCatalog.canonical_links?.selar_flagship_cleantech ||
      'https://selar.com/m/oyelakintosin';

    const replyText = matchedCatalog
      ? `Hello ${customerName}, thank you for reaching out via ${platform}! Regarding "${matchedCatalog.title}", you can access verified instant delivery here: ${recommendedUrl}. All Bethelmind Digital Solutions tools are backed by our 100% verified storefront & API infrastructure.`
      : `Hello ${customerName}, thank you for contacting Bethelmind Digital Solutions! We offer ${toolsCoverageCache.extensions_count} Chrome extensions, ${toolsCoverageCache.web_tools_count} interactive web tools, 15 Zyla APIs, and ${toolsCoverageCache.cross_linked_products_count} storefront products. Explore our verified catalog at https://www.bethelmindanalytics.com/showcase or ${recommendedUrl}.`;

    return NextResponse.json({
      status: 'success',
      data: {
        customer_name: customerName,
        platform,
        matched_product: matchedCatalog?.title || 'Bethelmind Verified Catalog',
        recommended_url: recommendedUrl,
        reply_text: replyText,
        verified_links_only: true,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Reply generation error';
    return NextResponse.json({ status: 'error', error: message }, { status: 500 });
  }
}
