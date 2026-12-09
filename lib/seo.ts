// Shared SEO settings: the canonical domain, page metadata, and Schema.org JSON-LD
// built from the same content the page renders.
import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import { faqs } from '@/app/_content';
import type { SiteContent } from './site-content';

// Canonical origin: NEXT_PUBLIC_SITE_URL (https://jejuwedding.app once that domain is
// connected in Vercel, see README), else the Vercel production domain, else local dev.
export const SITE_URL = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'http://localhost:3000')
).replace(/\/$/, '');

// The search keyword the whole site is built around.
export const SITE_NAME = '제주웨딩박람회';
// Other ways people search for the same fair.
export const SITE_ALT_NAMES = ['제주 웨딩박람회', '제주도 웨딩박람회', '제주 결혼박람회', '제주 웨딩페어', 'Jeju Wedding Fair'];
// Date the site went live; stands in for "last updated" where nothing was saved yet.
export const SITE_PUBLISHED = '2026-12-08T00:00:00+09:00';

// Brand card used as the share image.
export const DEFAULT_OG_IMAGE = {
    url: '/og/jejuwedding.jpg',
    width: 1200,
    height: 630,
    alt: '제주웨딩박람회 Jeju Wedding Fair',
};

export const SITE_KEYWORDS = [
    SITE_NAME,
    ...SITE_ALT_NAMES.slice(0, 4),
    '제주웨딩박람회 일정',
    '제주 웨딩홀',
    '제주 드레스',
    '제주 스드메',
    '제주 허니문',
    '제주 예물',
    '제주 한복',
];

// Placeholder copy reads "일정 추후 안내" / "… (추후 안내)".
const isPlaceholder = (s: string) => !s || s.includes('추후');

// "제주웨딩박람회 | 12.19 (토) – 12.20 (일) 제주 샬롬호텔 무료 참가신청"
export function homeTitle({ event, location }: SiteContent) {
    const when = isPlaceholder(event.dateMain) ? '' : ` ${event.dateMain}`;
    const where = isPlaceholder(location.placeName) ? '' : ` ${location.placeName}`;
    return `${SITE_NAME} |${when}${where} 무료 참가신청`;
}

export function homeDescription({ event, location }: SiteContent) {
    const when = isPlaceholder(event.dateMain) ? '' : ` ${event.dateMain}`;
    const where = isPlaceholder(location.placeName) ? '' : `, ${location.placeName}`;
    return `${SITE_NAME}${when}${where}. 드레스·스튜디오·메이크업, 제주 웨딩홀, 허니문, 예물·예복·한복·가전까지 한자리에서 비교하고 방문 사은품 100% 증정과 계약 혜택을 받아보세요.`;
}

type PageSeo = {
    title: string;
    description: string;
    path: string;
    ogTitle?: string;
    ogDescription?: string;
};

// Page metadata with canonical URL, Open Graph and Twitter card filled in consistently.
export function pageMetadata({ title, description, path, ogTitle, ogDescription }: PageSeo): Metadata {
    const images = [DEFAULT_OG_IMAGE];
    return {
        title: { absolute: title },
        description,
        keywords: SITE_KEYWORDS,
        // Lets Google show the large share image in results and Discover.
        robots: { index: true, follow: true, 'max-image-preview': 'large' },
        alternates: { canonical: path, types: { 'application/rss+xml': '/rss.xml' } },
        openGraph: {
            type: 'website',
            locale: 'ko_KR',
            siteName: SITE_NAME,
            url: path,
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            images,
        },
        twitter: {
            card: 'summary_large_image',
            title: ogTitle ?? title,
            description: ogDescription ?? description,
            images: images.map((i) => i.url),
        },
    };
}

/* ---------- JSON-LD ---------- */

const ORGANIZATION = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'JEJU WEDDING FAIR',
    telephone: '+82-10-8827-0696',
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
};

// Photo uploaded from the admin, if any; otherwise the share image.
const fairImage = ({ hero }: SiteContent) =>
    hero.image.startsWith('https://') ? hero.image : `${SITE_URL}${DEFAULT_OG_IMAGE.url}`;

// Today in Korea. Cached for a day so static pages can read the clock.
export async function kstToday() {
    'use cache';
    cacheLife('days');
    const now = new Date(Date.now() + 9 * 3600_000);
    return {
        year: now.getUTCFullYear(),
        month: now.getUTCMonth() + 1,
        iso: now.toISOString().slice(0, 10),
    };
}

const pad = (n: number) => String(n).padStart(2, '0');

// "12.19 (토) – 12.20 (일)" → ISO dates. The text carries no year, so a date more than
// three months before `today` is taken to be next year's. Returns null when undated.
export function fairDates(dateMain: string, today: { year: number; month: number }) {
    const days = [...dateMain.matchAll(/(\d{1,2})\.(\d{1,2})/g)].map((m) => [Number(m[1]), Number(m[2])]);
    if (!days.length) return null;
    const [[sm, sd], [em, ed] = days[0]] = days;
    const startYear = sm < today.month - 3 ? today.year + 1 : today.year;
    const endYear = em < sm ? startYear + 1 : startYear;
    return {
        startDate: `${startYear}-${pad(sm)}-${pad(sd)}`,
        endDate: `${endYear}-${pad(em)}-${pad(ed)}`,
    };
}

// Event markup for the fair, or null until it has a real date and venue.
function fairEvent(content: SiteContent, today: { year: number; month: number }) {
    const dates = fairDates(content.event.dateMain, today);
    const { location } = content;
    if (!dates || isPlaceholder(location.placeName)) return null;
    return {
        '@type': 'Event',
        '@id': `${SITE_URL}/#event`,
        name: SITE_NAME,
        alternateName: SITE_ALT_NAMES,
        description: homeDescription(content),
        url: SITE_URL,
        ...dates,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        isAccessibleForFree: true,
        location: {
            '@type': 'Place',
            name: location.placeName,
            address: {
                '@type': 'PostalAddress',
                streetAddress: [location.address1, location.address2].filter(Boolean).join(' '),
                addressRegion: '제주특별자치도',
                addressCountry: 'KR',
            },
        },
        image: [fairImage(content)],
        organizer: { '@id': `${SITE_URL}/#organization` },
        // Entry is free ("박람회 무료 참가신청").
        offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'KRW',
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}/#rsvp`,
        },
    };
}

export function homeJsonLd(content: SiteContent, today: { year: number; month: number }) {
    const event = fairEvent(content, today);
    return {
        '@context': 'https://schema.org',
        '@graph': [
            ORGANIZATION,
            {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                name: SITE_NAME,
                alternateName: SITE_ALT_NAMES,
                description: homeDescription(content),
                url: SITE_URL,
                inLanguage: 'ko-KR',
                publisher: { '@id': `${SITE_URL}/#organization` },
            },
            ...(event ? [event] : []),
            {
                '@type': 'FAQPage',
                mainEntity: faqs(content).map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    };
}
