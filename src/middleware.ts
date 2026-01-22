import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken } from './lib/auth';

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('dvarahx_token')?.value;
  const { pathname } = request.nextUrl;

  // Paths that require authentication
  const protectedPaths = ['/dashboard', '/market', '/exchange', '/invest', '/game'];
  const adminPaths = ['/admin'];
  const authPaths = ['/auth/login', '/auth/register', '/admin/login'];

  // Check if path is protected
  const isProtected = protectedPaths.some(path => pathname.startsWith(path));
  const isAdminRoute = adminPaths.some(path => pathname.startsWith(path));
  // Exclude login page from admin protection check to prevent redirect loops
  const isAdminProtected = isAdminRoute && pathname !== '/admin/login';

  // If on an auth page and already logged in, redirect
  if (token && authPaths.includes(pathname)) {
    const payload = await verifyToken(token);
    if (payload) {
      if (payload.role === 'admin') {
        return NextResponse.redirect(new URL('/admin', request.url));
      }
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // If path is not protected, continue
  if (!isProtected && !isAdminProtected) {
    return NextResponse.next();
  }

  // If no token, redirect to login
  if (!token) {
    if (isAdminProtected) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Verify token
  const payload = await verifyToken(token);
  if (!payload) {
    // Invalid token
    if (isAdminProtected) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Admin checks
  if (isAdminProtected && payload.role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*', 
    '/admin/:path*', 
    '/market/:path*',
    '/exchange/:path*',
    '/invest/:path*',
    '/game/:path*',
    '/auth/:path*'
  ],
};
