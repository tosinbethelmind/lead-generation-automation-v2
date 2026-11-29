import crypto from 'crypto';
import { cookies } from 'next/headers';
import { FoodsAdminRole } from './foods-types';

export const FOODS_ADMIN_COOKIE = 'bm_foods_admin_session';

function getAdminSecret(): string {
  return (
    process.env.FOODS_ADMIN_SECRET ||
    process.env.ADMIN_SECRET ||
    'bethelmind-foods-session-secret-2026'
  );
}

export function getExpectedAdminPassword(): string {
  return process.env.FOODS_ADMIN_PASSWORD || 'BethelFoods2026!';
}

export function resolvePasswordRole(password: string): FoodsAdminRole | null {
  const submitted = password.trim();
  if (!submitted) return null;

  const ownerPwd = getExpectedAdminPassword();
  const managerPwd = process.env.FOODS_MANAGER_PASSWORD?.trim();
  const kitchenPwd = process.env.FOODS_KITCHEN_PASSWORD?.trim();

  if (submitted === ownerPwd) return 'owner';
  if (managerPwd && submitted === managerPwd) return 'manager';
  if (kitchenPwd && submitted === kitchenPwd) return 'kitchen';
  return null;
}

export function createAdminSessionToken(role: FoodsAdminRole = 'owner'): string {
  const payload = JSON.stringify({
    scope: 'foods_admin',
    role,
    iat: Date.now(),
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  });
  const encoded = Buffer.from(payload).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAdminSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined): {
  authenticated: boolean;
  role: FoodsAdminRole | null;
} {
  if (!token || !token.includes('.')) {
    return { authenticated: false, role: null };
  }
  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) {
    return { authenticated: false, role: null };
  }

  const expectedSig = crypto
    .createHmac('sha256', getAdminSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) {
    return { authenticated: false, role: null };
  }
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { authenticated: false, role: null };
  }

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8')) as {
      scope?: string;
      role?: string;
      exp?: number;
    };
    const isValidScope = payload.scope === 'foods_admin' || payload.role === 'foods_admin';
    if (!isValidScope) {
      return { authenticated: false, role: null };
    }
    if (!payload.exp || Date.now() > payload.exp) {
      return { authenticated: false, role: null };
    }
    const role: FoodsAdminRole =
      payload.role === 'manager' || payload.role === 'kitchen' ? payload.role : 'owner';
    return { authenticated: true, role };
  } catch {
    return { authenticated: false, role: null };
  }
}

export async function getFoodsAdminSession(): Promise<{
  authenticated: boolean;
  role: FoodsAdminRole | null;
}> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(FOODS_ADMIN_COOKIE)?.value;
    return verifyAdminSessionToken(token);
  } catch {
    return { authenticated: false, role: null };
  }
}

export async function isFoodsAdminAuthenticated(): Promise<boolean> {
  const session = await getFoodsAdminSession();
  return session.authenticated;
}
