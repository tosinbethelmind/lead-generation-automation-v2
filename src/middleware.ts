import { NextRequest, NextResponse } from 'next/server';

const FOOD_HOSTS = new Set([
  'bethelmindfoods.com',
  'www.bethelmindfoods.com',
  'bethelmindfoods.com.ng',
  'www.bethelmindfoods.com.ng',
  'foods.bethelmindanalytics.com',
]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const { pathname } = request.nextUrl;

  if (FOOD_HOSTS.has(host) && (pathname === '/' || pathname === '/home')) {
    const url = request.nextUrl.clone();
    url.pathname = '/foods';
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/home'],
};
