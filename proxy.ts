import { NextResponse, type NextRequest } from 'next/server';
import { refreshSessionToken, SESSION_COOKIE, SESSION_COOKIE_OPTIONS } from './lib/session';

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Optimistic redirect for signed-out visitors. Every admin loader and
    // Server Function still calls requireAdmin() itself.
    if (pathname === '/admin' || pathname.startsWith('/admin/')) {
        if (pathname === '/admin/login') return;
        const refreshed = refreshSessionToken(request.cookies.get(SESSION_COOKIE)?.value);
        if (!refreshed) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
        // Only real activity pushes the idle deadline forward: opening an admin page, or the
        // idle guard's keep-alive when someone clicks or types. Background fetches (prefetches,
        // router requests) don't; Next strips their router headers before this runs, but the
        // browser's Sec-Fetch-Dest still tells a page load apart. Same rule as IdleGuard.
        const pageLoad = request.headers.get('sec-fetch-dest') === 'document';
        if (!pageLoad && pathname !== '/admin/session') return;
        const response = NextResponse.next();
        response.cookies.set(SESSION_COOKIE, refreshed.token, { ...SESSION_COOKIE_OPTIONS, maxAge: refreshed.maxAge });
        return response;
    }
}

export const config = {
    matcher: ['/admin', '/admin/:path*'],
};
