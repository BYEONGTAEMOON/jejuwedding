import type { NextConfig } from 'next';

// Only this project's Blob store may be resized by the image optimizer, so it can't be used
// to proxy (and bill for) images from other stores. The token reads
// "vercel_blob_rw_<storeId>_<secret>"; the store is served from <storeId>.public.blob.vercel-storage.com.
const blobStoreId = process.env.BLOB_READ_WRITE_TOKEN?.split('_')[3]?.toLowerCase();

const nextConfig: NextConfig = {
    devIndicators: false,
    poweredByHeader: false,
    // The earlier honeymoon-fair pages (/daegu, /ulsan, /pohang, /schedule) and a /jeju
    // link all land on the one fair page. 301 rather than Next's default 308, which older
    // crawlers (Naver's included) don't always treat as a permanent move.
    async redirects() {
        return ['daegu', 'ulsan', 'pohang', 'schedule', 'jeju'].map((slug) => ({
            source: `/${slug}`,
            destination: '/',
            statusCode: 301,
        }));
    },
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    // No framing anywhere (clickjacking on the admin and the reservation form).
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
            {
                // Photos in public/ have stable names, so they can be replaced in a deploy: browsers
                // keep them a day, the CDN a week. /_next/image inherits this max-age as well.
                source: '/:dir(assets|og)/:path*',
                headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400' }],
            },
            {
                source: '/admin/:path*',
                headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
            },
        ];
    },
    images: {
        // Photos uploaded from the admin live in Vercel Blob.
        remotePatterns: blobStoreId
            ? [{ protocol: 'https', hostname: `${blobStoreId}.public.blob.vercel-storage.com`, pathname: '/**' }]
            : [],
    },
    experimental: {
        agentFeedback: true,
    },
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            '*.css': {
                loaders: ['@tailwindcss/turbopack'],
                as: '*.css',
            },
        },
    },
};

export default nextConfig;
