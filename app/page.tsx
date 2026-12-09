import type { Metadata } from 'next';
import { Landing } from './_components/landing';
import { getSiteContent } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { homeDescription, homeTitle, pageMetadata, SITE_NAME } from '@/lib/seo';

// Title and description follow the admin-edited date and venue.
export async function generateMetadata(): Promise<Metadata> {
    const content = await getSiteContent(DEFAULT_REGION);
    return pageMetadata({
        title: homeTitle(content),
        description: homeDescription(content),
        path: '/',
        ogTitle: `${SITE_NAME} | 방문만 해도 선물 100% 증정`,
    });
}

export default function Home() {
    return <Landing />;
}
