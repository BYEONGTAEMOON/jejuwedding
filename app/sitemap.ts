import type { MetadataRoute } from 'next';
import { getContentUpdatedAt, getSiteContent } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { DEFAULT_OG_IMAGE, SITE_PUBLISHED, SITE_URL } from '@/lib/seo';
import { BENEFITS, GIFT_TIERS, HALLS, VISIT_GIFT } from '@/app/_content';
import heroImage from '@/public/assets/hero.jpg';

// Only "/" is indexable (the admin is noindex, old URLs redirect). lastmod is the last admin
// save or code-side copy change; the image list helps Google and Naver index the photos.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const [content, updated] = await Promise.all([
        getSiteContent(DEFAULT_REGION),
        getContentUpdatedAt(DEFAULT_REGION),
    ]);
    const abs = (src: string) => (src.startsWith('https://') ? src : `${SITE_URL}${src}`);
    const images = [
        DEFAULT_OG_IMAGE.url,
        content.hero.image || heroImage.src,
        ...BENEFITS.map((b) => b.image),
        VISIT_GIFT.image,
        ...GIFT_TIERS.map((t) => t.image),
        ...HALLS.map((h) => h.image),
    ].map(abs);
    return [
        {
            url: SITE_URL,
            lastModified: updated && Date.parse(updated) > Date.parse(SITE_PUBLISHED) ? updated : SITE_PUBLISHED,
            changeFrequency: 'weekly',
            priority: 1,
            images,
        },
    ];
}
