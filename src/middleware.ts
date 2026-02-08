import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth-edge';

const COOKIE_NAME = 'trade-journal-session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(COOKIE_NAME)?.value;

  console.log(`[MW] path=${pathname} hasToken=${!!token} cookies=${Array.from(request.cookies.getAll().map(c => c.name)).join(',')}`);

  if (!token) {
    console.log('[MW] No token found, redirecting to /login');
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    return NextResponse.redirect(loginUrl);
  }

  const session = await verifyToken(token);
  if (!session) {
    console.log('[MW] Token invalid, redirecting to /login');
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    return NextResponse.redirect(loginUrl);
  }

  console.log(`[MW] OK user=${session.username}`);
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!login|public|api/auth|_next|favicon\\.ico).*)',
  ],
};
