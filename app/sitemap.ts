import type { MetadataRoute } from 'next';
import { getContentUpdatedAt } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { SITE_PUBLISHED, SITE_URL } from '@/lib/seo';

// One page; lastmod is the last admin save.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    return [
        {
            url: SITE_URL,
            lastModified: (await getContentUpdatedAt(DEFAULT_REGION)) ?? SITE_PUBLISHED,
            changeFrequency: 'weekly',
            priority: 1,
        },
    ];
}
