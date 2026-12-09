import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

// Everything public is crawlable. The admin is login-only and also answers noindex (meta tag and
// X-Robots-Tag), so it stays out of the index even if a crawler finds a link to it.
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: '*', allow: '/', disallow: ['/admin'] },
        sitemap: `${SITE_URL}/sitemap.xml`,
    };
}
