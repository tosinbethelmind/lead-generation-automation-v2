import { NextRequest, NextResponse } from 'next/server';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

const ENTITLEMENT_REDEEM_URL = 'https://api.bethelmindanalytics.com/api/entitlements/redeem';

export async function OPTIONS() {
  return new NextResponse(null, { status: 200, headers: CORS_HEADERS });
}

/**
 * Proxies voucher/license redemption strictly to the Unified Cross-Platform
 * Entitlement Engine at https://api.bethelmindanalytics.com/api/entitlements/redeem.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const codeUpper = typeof body?.code === 'string' ? body.code.trim().toUpperCase() : '';
    const buyerEmail = typeof body?.email === 'string' ? body.email.trim() : '';

    if (!codeUpper || !buyerEmail) {
      return NextResponse.json(
        { status: 'error', detail: 'Buyer email and redemption code are required.' },
        { status: 400, headers: CORS_HEADERS }
      );
    }

    const upstream = await fetch(ENTITLEMENT_REDEEM_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: buyerEmail, code: codeUpper }),
    });

    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data, {
      status: upstream.status,
      headers: CORS_HEADERS,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Entitlement proxy error';
    return NextResponse.json(
      { status: 'error', detail: message },
      { status: 502, headers: CORS_HEADERS }
    );
  }
}
