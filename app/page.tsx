import { Landing } from './_components/landing';
import { HOME_DESCRIPTION, HOME_OG_DESCRIPTION, HOME_TITLE, pageMetadata } from '@/lib/seo';

// Fixed title and descriptions for the one indexable page; the dates and venue live in the
// page body and the Event JSON-LD.
export const metadata = pageMetadata({
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    path: '/',
    ogDescription: HOME_OG_DESCRIPTION,
});

export default function Home() {
    return <Landing />;
}
