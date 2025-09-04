
import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const isAuthPage = req.nextUrl.pathname.startsWith('/auth');
    const isPublicPage = req.nextUrl.pathname === '/';
    
    // Redirect authenticated users away from auth pages
    if (isAuthPage && isAuth) {
      const role = token?.role;
      if (role === 'ADMIN' || role === 'EMPLOYEE') {
        return NextResponse.redirect(new URL('/admin', req.url));
      } else {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    // Allow public pages
    if (isPublicPage) {
      return NextResponse.next();
    }

    // Protect dashboard and admin routes
    if (!isAuth && !isAuthPage) {
      return NextResponse.redirect(new URL('/auth/signin', req.url));
    }

    // Check admin/employee access
    if (req.nextUrl.pathname.startsWith('/admin')) {
      const role = token?.role;
      if (role !== 'ADMIN' && role !== 'EMPLOYEE') {
        return NextResponse.redirect(new URL('/dashboard', req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => true, // Let the middleware handle all the logic
    },
  }
);

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|assets).*)',
  ]
};
