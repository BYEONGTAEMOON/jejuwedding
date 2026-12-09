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
// Last change to the page copy in code; stands in for "last updated" (sitemap lastmod, RSS
// pubDate) until the admin saves something newer. Bump it when titles or copy change.
export const SITE_PUBLISHED = '2026-12-09T00:00:00+09:00';

// Brand card used as the share image: the venue photo with the fair's name.
export const DEFAULT_OG_IMAGE = {
    url: '/og/jejuwedding.jpg',
    width: 1200,
    height: 630,
    alt: '제주 샬롬호텔에서 열리는 제주웨딩박람회 무료 참가신청 안내',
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

// Home page title and descriptions. Both spellings ("제주 웨딩박람회" and "제주웨딩박람회")
// appear, since people search for both.
export const HOME_TITLE = `제주 웨딩박람회 최대규모 전시 현장 | ${SITE_NAME}`;
export const HOME_DESCRIPTION =
    '제주 최대규모 웨딩박람회에서 웨딩홀, 스드메, 예물, 예복, 한복, 허니문 등 결혼 준비에 필요한 다양한 업체와 혜택을 한자리에서 만나보세요. 제주 웨딩박람회 일정과 참가 혜택을 확인하세요.';
export const HOME_OG_DESCRIPTION =
    '제주 웨딩박람회에서 웨딩홀, 스드메, 예물, 예복, 허니문까지 한자리에서 비교하고 다양한 박람회 혜택을 확인하세요.';

// Event description for the JSON-LD and RSS: follows the admin-edited date and venue.
export function eventDescription({ event, location }: SiteContent) {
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

// Operator details as printed in the footer.
const ORGANIZATION = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: '(주)반하다컨설팅',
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
        description: eventDescription(content),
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
                addressLocality: '제주시',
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

// One page, so no BreadcrumbList: Organization → WebSite → WebPage (about the Event), plus the FAQ
// shown on the page.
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
                description: HOME_DESCRIPTION,
                url: SITE_URL,
                inLanguage: 'ko-KR',
                publisher: { '@id': `${SITE_URL}/#organization` },
            },
            {
                '@type': 'WebPage',
                '@id': `${SITE_URL}/#webpage`,
                url: SITE_URL,
                name: HOME_TITLE,
                description: HOME_DESCRIPTION,
                inLanguage: 'ko-KR',
                isPartOf: { '@id': `${SITE_URL}/#website` },
                primaryImageOfPage: { '@type': 'ImageObject', url: fairImage(content) },
                ...(event ? { about: { '@id': `${SITE_URL}/#event` } } : {}),
            },
            ...(event ? [event] : []),
            {
                '@type': 'FAQPage',
                '@id': `${SITE_URL}/#faq`,
                isPartOf: { '@id': `${SITE_URL}/#webpage` },
                mainEntity: faqs(content).map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    };
}
