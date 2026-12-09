import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { Suspense } from 'react';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo';
import { Tracking } from './_components/tracking';
import './globals.css';

// Defaults for every page; "/" overrides title, description and canonical URL
// through pageMetadata() in lib/seo.ts.
export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: SITE_NAME,
    openGraph: { type: 'website', locale: 'ko_KR', siteName: SITE_NAME, images: [DEFAULT_OG_IMAGE] },
    twitter: { card: 'summary_large_image', images: [DEFAULT_OG_IMAGE.url] },
    verification: {
        other: {
            // Naver Search Advisor ownership check for https://jejuwedding.app.
            'naver-site-verification': '6ca8a9b51c6bbba599e7c19f903d0fed212959fa',
            // Meta Business domain verification (the code is per business account, not per domain).
            'facebook-domain-verification': 'rm209f2v0nab67d7oq379mejtduxdt',
        },
    },
};

export const viewport: Viewport = { themeColor: '#e0706f' };

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ko">
            <head>
                <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="" />
                {/* Dynamic subset: the browser downloads only the Hangul ranges a page uses
                    instead of a ~750KB file per weight. */}
                <link
                    rel="stylesheet"
                    href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
                />
            </head>
            <body>
                {/* Tracking reads the URL (to skip /admin), so it streams in after the static shell. */}
                <Suspense fallback={null}>
                    <Tracking />
                </Suspense>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
