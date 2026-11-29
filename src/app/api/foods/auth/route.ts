import { NextRequest, NextResponse } from 'next/server';
import {
  createAdminSessionToken,
  FOODS_ADMIN_COOKIE,
  getFoodsAdminSession,
  resolvePasswordRole,
} from '@/lib/foods-auth';

export async function GET() {
  const session = await getFoodsAdminSession();
  return NextResponse.json({
    authenticated: session.authenticated,
    role: session.role,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { password?: string; action?: string };

    if (body.action === 'logout') {
      const res = NextResponse.json({ ok: true, authenticated: false, role: null });
      res.cookies.delete(FOODS_ADMIN_COOKIE);
      return res;
    }

    const role = resolvePasswordRole(body.password || '');
    if (!role) {
      return NextResponse.json(
        { error: 'Invalid admin password. Please try again.' },
        { status: 401 }
      );
    }

    const token = createAdminSessionToken(role);
    const res = NextResponse.json({ ok: true, authenticated: true, role });
    res.cookies.set(FOODS_ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
