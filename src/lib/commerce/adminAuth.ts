import { NextRequest } from 'next/server';
import { getAdminUser, type AdminUser } from '@/lib/auth';
import { verifySessionToken } from '@/lib/session';
import { getTenantByToken, isTenantActive, type TenantRecord } from '@/lib/tenantContext';

export interface WorkspaceAuthContext {
  mode: 'admin' | 'tenant';
  tenantId: string;
  admin?: AdminUser;
  tenant?: TenantRecord;
}

export async function resolveAdminRequest(req: NextRequest): Promise<AdminUser | null> {
  const bearer = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
  const headerToken = (req.headers.get('x-admin-token') || '').trim();
  const rawToken = bearer || headerToken;

  if (rawToken) {
    const direct = getAdminUser(rawToken);
    if (direct) return direct;
  }

  const cookieVal = req.cookies.get('admin-token')?.value;
  if (cookieVal) {
    const session = await verifySessionToken(cookieVal);
    if (session) {
      return {
        id: 'session-admin',
        name: session.name,
        email: 'admin@bethelmindanalytics.com',
        role: session.role as any,
        permissions: ['*'],
      };
    }
  }

  return null;
}

/**
 * Resolves either a super-admin/staff session (with optional tenantId override)
 * OR an authenticated active tenant session strictly locked to their own tenantId.
 */
export async function resolveWorkspaceAuth(
  req: NextRequest,
  requestedTenantId?: string | null
): Promise<WorkspaceAuthContext | null> {
  const admin = await resolveAdminRequest(req);
  if (admin) {
    return {
      mode: 'admin',
      tenantId: requestedTenantId && requestedTenantId.trim() ? requestedTenantId.trim() : 'bethelmind_internal',
      admin,
    };
  }

  const tenantToken =
    (req.headers.get('x-tenant-token') || '').trim() ||
    (req.cookies.get('tenant-token')?.value || '').trim();

  if (!tenantToken) return null;

  const tenant = await getTenantByToken(tenantToken);
  if (!tenant || !isTenantActive(tenant)) return null;

  return {
    mode: 'tenant',
    tenantId: tenant.id,
    tenant,
  };
}
