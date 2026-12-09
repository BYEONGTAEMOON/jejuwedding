// Admin-editable site content: shape, defaults, and input sanitizing.
// Shared by the public page, the admin editors, and the server actions.
// Every section is stored per region (see lib/regions.ts).

import type { RegionId } from './regions';

// `desc` is the perk line under the name, e.g. "리조트 런치&디너 · 풀빌라 4박 무료 업그레이드".
export type PartnerItem = { name: string; image: string; desc: string };
export type PartnerCategory = {
    id: string;
    label: string;
    count: string;
    items: PartnerItem[];
};

export type TickerEntry = { name: string; phone4: string; ago: string };

// `bold` follows `text` in bold, e.g. "…견적과 비교해 봤는데" + "20만 원 더 저렴했어요!"
export type Review = { text: string; bold: string; author: string; image: string };

export type SiteContent = {
    // Header brand and hero copy. `subtitle` may contain line breaks.
    event: {
        brand: string;
        eyebrow: string;
        titleLine1: string;
        titleAccent: string;
        titleRest: string;
        subtitle: string;
        dateMain: string;
        dateSub: string;
    };
    // image '' means the bundled public/assets/hero.jpg.
    hero: { image: string; alt: string };
    reviews: Review[];
    seats: { total: number; left: number };
    location: {
        placeName: string;
        placeAddress: string;
        address1: string;
        address2: string;
        addressNote: string;
        phone: string;
        hours: string;
        notice: string;
        mapQuery: string;
        naverUrl: string;
        tmapUrl: string;
    };
    form: {
        weddingMonths: string[];
        visitDays: string[];
    };
    ticker: { enabled: boolean; entries: TickerEntry[] };
    partners: PartnerCategory[];
};

export type SectionKey = keyof SiteContent;
export const SECTION_KEYS: SectionKey[] = [
    'event',
    'hero',
    'reviews',
    'seats',
    'location',
    'form',
    'ticker',
    'partners',
];

const r = (name: string, image: string, desc: string): PartnerItem => ({
    name,
    image: `/assets/resorts/${image}.jpg`,
    desc,
});

export const DEFAULT_CONTENT: SiteContent = {
    event: {
        brand: '제주웨딩박람회',
        eyebrow: '27~28년 최대규모',
        titleLine1: 'JEJU WEDDING FAIR',
        titleAccent: '제주',
        titleRest: '웨딩박람회',
        subtitle: '스드메부터 웨딩홀 · 허니문 · 예물 · 혼수까지,\n제주 결혼준비를 한자리에서 비교하고 혜택까지 챙기세요.',
        dateMain: '12.19 (토) – 12.20 (일)',
        dateSub: '',
    },
    hero: { image: '', alt: '제주웨딩박람회가 열리는 제주 샬롬호텔 전경' },
    // Shown on the page only once real reviews are added from the admin.
    reviews: [],
    seats: { total: 100, left: 23 },
    location: {
        placeName: '제주 샬롬호텔',
        placeAddress: '제주 제주시 동광로 34 샬롬호텔',
        address1: '제주 제주시 동광로 34',
        address2: '샬롬호텔 제주',
        addressNote: '',
        phone: '010.8827.0696',
        hours: '',
        notice: '',
        mapQuery: '제주 제주시 동광로 34',
        naverUrl: '',
        tmapUrl: '',
    },
    form: {
        weddingMonths: ['2027년 상반기', '2027년 하반기', '2028년 상반기', '2028년 하반기', '미정'],
        visitDays: ['12/19(토)', '12/20(일)'],
    },
    ticker: {
        enabled: true,
        entries: [
            { name: '정O연', phone4: '2582', ago: '19분 전' },
            { name: '김O훈', phone4: '7710', ago: '7분 전' },
            { name: '이O서', phone4: '0943', ago: '3분 전' },
            { name: '박O민', phone4: '3318', ago: '방금 전' },
        ],
    },
    // Honeymoon resorts by destination (허니문 section), recommended PICKs first.
    partners: [
        {
            id: 'bali',
            label: '발리',
            count: '12곳',
            items: [
                r('울루밸리 리트리트', 'bali-ulu-valley-retreat', '프라이빗 풀빌라에서 발리의 아름다운 자연을 만끽하는 럭셔리 리조트'),
                r('사마베 발리 스위트 앤 빌라', 'bali-samabe-suites-villas', '눈부신 인도양 전망과 프라이빗 풀빌라가 선사하는 품격 있는 휴식'),
                r('포시즌스 앳 짐바란 베이', 'bali-four-seasons-jimbaran', '짐바란의 아름다운 선셋과 발리 전통의 감성이 어우러진 럭셔리 리조트'),
                r('블루라군 아비아', 'bali-blue-lagoon-avia', '리조트 런치&디너 · 사누르↔렘봉안 왕복 비용'),
                r('문뚝플랜테이션', 'bali-munduk-plantation', '리조트 런치&디너 + 스파 · 데일리 애프터눈티'),
                r('밤부텔', 'bali-bambu-tel', '리조트 런치&디너&와인 + 마사지 · 데일리 선셋칵테일'),
                r('와카강가', 'bali-wakagangga', '리조트 런치&캔들라이트디너 + 스파 · 와카랜드크루즈 제공'),
                r('원일레븐', 'bali-one-eleven', '리조트 런치&캔들라이트디너 + 스파 · 풀빌라 4박 무료 업그레이드'),
                r('켄란', 'bali-kenran', '리조트 런치&디너 · 리조트 마사지'),
                r('스마트스미냑', 'bali-smart-seminyak', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
                r('비바라', 'bali-vivara', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
                r('룸비니', 'bali-lumbini', '리조트 런치&디너 + 마사지 · 풀빌라 4박 무료 업그레이드'),
            ],
        },
        {
            id: 'samui',
            label: '코사무이',
            count: '9곳',
            items: [
                r('W 코사무이', 'samui-w', '파노라마 오션뷰의 우바와 프라이빗 비치 · 한 단계 무료 룸 업그레이드 · 플로팅 조식'),
                r('더 리츠칼튼 코사무이', 'samui-ritz-carlton', '광활한 자연 속 품격 있는 휴양 · 커플 스파 1시간 1회 · 리조트 중식 1회'),
                r('콘래드 코사무이', 'samui-conrad', '다섯 개의 섬이 보이는 절벽 위 선셋 · 리조트 중식 1회 · 리조트 디너 1회'),
                r('아만타라푸라', 'samui-amantara-pura', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('온더블루', 'samui-on-the-blue', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('힐사이드비치', 'samui-hillside-beach', '플로팅 조식 · 풀빌라 4박 업그레이드'),
                r('통사이베이', 'samui-tongsai-bay', '와인 1병 · 리조트 중식 1회'),
                r('식스센스', 'samui-six-senses', '리조트 중식 1회 · 리조트 디너 1회'),
                r('사이사무이', 'samui-sai-samui', '리조트 중식 1회 · 리조트 디너 1회'),
            ],
        },
        {
            id: 'europe',
            label: '유럽',
            count: '4코스',
            items: [
                r('서유럽', 'europe-west', '각 나라 허니문 전용투어 · 스위스 융프라우 등정권'),
                r('동유럽', 'europe-east', '각 나라 허니문 전용투어 · 근교 도시 관광'),
                r('남유럽', 'europe-south', '풍부한 역사와 눈부신 지중해의 풍경이 어우러진 매력적인 여행지'),
                r('스페인', 'europe-spain', '허니문 전용투어 · 근교 도시 관광'),
            ],
        },
        {
            id: 'maldives',
            label: '몰디브',
            count: '3곳',
            items: [
                r('시암월드', 'maldives-siyam-world', '지루할 틈 없이 다채로운 액티비티와 즐길 거리로 가득한 몰디브의 대형 리조트'),
                r('시루펜푸시', 'maldives-sirru-fen-fushi', "넓고 투명한 라군에서 조용하고 프라이빗한 진짜 휴식을 만끽하는 '비밀의 섬'"),
                r('헤리턴스 아라', 'maldives-heritance-aarah', '수준급 다이닝과 럭셔리한 휴양을 동시에 즐기는 프리미엄 올인클루시브 리조트'),
            ],
        },
        {
            id: 'hawaii',
            label: '하와이',
            count: '3곳',
            items: [
                r('알로힐라니 리조트', 'hawaii-alohilani', '와이키키의 활기와 아름다운 오션뷰가 어우러진 감각적인 리조트'),
                r('힐튼 가든 인 와이키키 비치', 'hawaii-hilton-garden-inn-waikiki', '하와이의 설렘과 여유, 실속 있는 휴식의 완벽한 밸런스'),
                r('쉐라톤 와이키키', 'hawaii-sheraton-waikiki', '다이아몬드 헤드를 바라보는 인피니티풀에서 영화 같은 허니문을 즐길 수 있는 리조트'),
            ],
        },
    ],
};

// Every region starts from the same defaults (there is one, 제주).
export const defaultContent: (region: RegionId) => SiteContent = () => DEFAULT_CONTENT;

export const tickerText = (e: TickerEntry) =>
    `${e.name}님 010-****-${e.phone4} · ${e.ago} 신청 완료`;

export const naverMapUrl = (loc: SiteContent['location']) =>
    loc.naverUrl || `https://map.naver.com/p/search/${encodeURIComponent(loc.mapQuery)}`;

export const googleMapEmbedUrl = (query: string) =>
    `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;

/* ---------- Sanitizing: coerce untrusted input into the expected shape ---------- */

const str = (v: unknown, max = 200) =>
    typeof v === 'string' ? v.trim().slice(0, max) : '';

const strList = (v: unknown, maxItems = 30) =>
    Array.isArray(v) ? v.map((x) => str(x, 60)).filter(Boolean).slice(0, maxItems) : [];

const int = (v: unknown, min: number, max: number) => {
    const n = Math.round(Number(v));
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min;
};

const obj = (v: unknown): Record<string, unknown> =>
    v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

// Only same-site asset paths and https URLs are allowed as image/link targets.
// Site paths or https URLs only; "//host" (protocol-relative) would point off-site.
const safeUrl = (v: unknown) => {
    const s = str(v, 500);
    return (s.startsWith('/') && !s.startsWith('//')) || s.startsWith('https://') ? s : '';
};

export const sanitize: { [K in SectionKey]: (v: unknown) => SiteContent[K] } = {
    event(v) {
        const o = obj(v);
        return {
            brand: str(o.brand, 40),
            eyebrow: str(o.eyebrow, 80),
            titleLine1: str(o.titleLine1, 40),
            titleAccent: str(o.titleAccent, 40),
            titleRest: str(o.titleRest, 40),
            subtitle: str(o.subtitle, 300),
            dateMain: str(o.dateMain, 60),
            dateSub: str(o.dateSub, 60),
        };
    },
    hero(v) {
        const o = obj(v);
        return { image: safeUrl(o.image), alt: str(o.alt, 100) };
    },
    reviews(v) {
        return (Array.isArray(v) ? v : [])
            .map((r) => {
                const o = obj(r);
                return {
                    text: str(o.text, 500),
                    bold: str(o.bold, 200),
                    author: str(o.author, 80),
                    image: safeUrl(o.image),
                };
            })
            .filter((r) => r.text || r.bold)
            .slice(0, 40);
    },
    seats(v) {
        const o = obj(v);
        const total = int(o.total, 1, 100000);
        return { total, left: int(o.left, 0, total) };
    },
    location(v) {
        const o = obj(v);
        const address1 = str(o.address1);
        return {
            placeName: str(o.placeName),
            placeAddress: str(o.placeAddress),
            address1,
            address2: str(o.address2),
            addressNote: str(o.addressNote),
            phone: str(o.phone, 40),
            hours: str(o.hours, 80),
            notice: str(o.notice, 300),
            mapQuery: str(o.mapQuery) || address1,
            naverUrl: safeUrl(o.naverUrl),
            tmapUrl: safeUrl(o.tmapUrl),
        };
    },
    form(v) {
        const o = obj(v);
        const weddingMonths = strList(o.weddingMonths);
        const visitDays = strList(o.visitDays);
        return {
            weddingMonths: weddingMonths.length ? weddingMonths : DEFAULT_CONTENT.form.weddingMonths,
            visitDays: visitDays.length ? visitDays : DEFAULT_CONTENT.form.visitDays,
        };
    },
    ticker(v) {
        const o = obj(v);
        const entries = (Array.isArray(o.entries) ? o.entries : [])
            .map((e) => {
                const r = obj(e);
                return {
                    name: str(r.name, 20),
                    phone4: str(r.phone4, 4).replace(/\D/g, '').padStart(4, '0'),
                    ago: str(r.ago, 20),
                };
            })
            .filter((e) => e.name)
            .slice(0, 100);
        return { enabled: o.enabled !== false, entries };
    },
    partners(v) {
        return (Array.isArray(v) ? v : [])
            .map((c, i) => {
                const r = obj(c);
                return {
                    id: str(r.id, 40) || `cat-${i}`,
                    label: str(r.label, 30),
                    count: str(r.count, 20),
                    items: (Array.isArray(r.items) ? r.items : [])
                        .map((it) => {
                            const x = obj(it);
                            return { name: str(x.name, 60), image: safeUrl(x.image), desc: str(x.desc, 120) };
                        })
                        .filter((it) => it.name)
                        .slice(0, 50),
                };
            })
            .filter((c) => c.label)
            .slice(0, 12);
    },
};

/* ---------- Random applicant generator for the ticker ---------- */

const SURNAMES = '김이박최정강조윤장임한오서신권황안송류홍';
const GIVEN = '민서지수현은하윤예준도건우진영아연유채원나경';
const pick = (s: string) => s[Math.floor(Math.random() * s.length)];

export function randomTickerEntries(count: number): TickerEntry[] {
    const minutes = Array.from({ length: count }, () => Math.floor(Math.random() * 60))
        .sort((a, b) => b - a);
    return minutes.map((m) => ({
        name: `${pick(SURNAMES)}O${pick(GIVEN)}`,
        phone4: String(Math.floor(Math.random() * 10000)).padStart(4, '0'),
        ago: m < 1 ? '방금 전' : `${m}분 전`,
    }));
}
