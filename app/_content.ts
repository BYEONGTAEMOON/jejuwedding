// Copy managed in code only (the admin edits lib/site-content.ts sections).
import type { SiteContent } from '@/lib/site-content';

export const NAV = [
    { href: '#benefits', label: '혜택' },
    { href: '#gift', label: '사은품' },
    { href: '#hall', label: '웨딩홀' },
    { href: '#honeymoon', label: '허니문' },
    { href: '#location', label: '오시는 길' },
];

// "제주 웨딩페어의 품격": the three reasons in the WHY band. `highlight` is coloured.
export const WHY = [
    {
        stat: '한곳에서 해결',
        highlight: '해결',
        title: '웨딩은 기본!',
        desc: '예물, 예복, 허니문에서 혼수까지 한 자리에서 비교하고 상담받으세요.',
    },
    {
        stat: '인기 브랜드',
        highlight: '브랜드',
        title: '대표 혼수 & 웨딩 업체 참가',
        desc: '탄탄한 제휴 업체 참여 기준으로 참가 업체를 정합니다.',
    },
    {
        stat: '최대규모 현장',
        highlight: '최대규모',
        title: '웨딩 노하우와 다양한 혜택',
        desc: '박람회 현장까지 완벽한 규모로 준비했습니다.',
    },
];

// Every visitor gets this. The photo is a transparent cut-out.
export const VISIT_GIFT = {
    name: '더세라 썬크림',
    value: '4만원 상당',
    image: '/assets/gifts/thesera-suncream.png',
    alt: '더세라 퍼펙트 썬스크린 튜브',
};

// "인기 선물 사은품 축제": gifts by the number of contracts signed at the fair.
export const GIFT_TIERS = [
    { count: '2개', gift: '스타벅스 5만원 증정', image: '/assets/gifts/starbucks.jpg', alt: '스타벅스 로고' },
    { count: '3개', gift: '상품권 10만원 증정', image: '/assets/gifts/shinsegae.jpg', alt: '신세계 상품권 로고' },
    { count: '4개', gift: '기프트카드 15만원 증정', image: '/assets/gifts/outback.jpg', alt: '아웃백 스테이크하우스 로고' },
    { count: '6개', gift: '현금 50만원 페이백', image: '/assets/gifts/cash.jpg', alt: '오만원권 지폐 묶음' },
];

export const PREMIUM_LIST = '드레스 · 스튜디오 · 메이크업 · 웨딩홀 · 허니문 · 예물 · 예복 · 한복 · 에스테틱';

// Benefit rows, one per category, each with a photo in public/assets/benefits/.
// Each detail is a [plain text, bold text] pair joined with " · ".
export const BENEFITS: { value: string; image: string; alt: string; title: string; details: [string, string][] }[] = [
    {
        value: '드레스',
        image: '/assets/benefits/dress.jpg',
        alt: '하이엔드 웨딩드레스를 입은 신부',
        title: '하이엔드 드레스 무료 피팅',
        details: [
            ['참가하신 모든 예신', '무료 드레스 피팅'],
            ['최신 국내외 하이엔드 드레스', '직접 셀렉'],
            ['셀프촬영으로', '추억 남기기'],
        ],
    },
    {
        value: '스튜디오',
        image: '/assets/benefits/studio.jpg',
        alt: '스튜디오에서 웨딩 촬영 중인 신랑 신부',
        title: '인생 사진 스튜디오',
        details: [['결혼의 인생 사진을 만나볼 수 있는', '스튜디오 상담']],
    },
    {
        value: '웨딩홀',
        image: '/assets/benefits/hall.jpg',
        alt: '꽃장식과 원형 테이블이 놓인 웨딩홀 연회장',
        title: '제주 웨딩홀 특별기획',
        details: [
            ['대관료', '최대 할인'],
            ['식대', '추가 할인'],
            ['무료 시식 · 플라워 샤워 등', '추가 서비스'],
            ['실제 웨딩홀 공간', '골든타임'],
        ],
    },
    {
        value: '허니문',
        image: '/assets/benefits/honeymoon.jpg',
        alt: '바다가 내려다보이는 허니문 리조트',
        title: '허니문 얼리버드 특가',
        details: [
            ['인기 지역 총출동', '커플 최대 할인'],
            ['서비스 보장제', '안심여행 보장'],
            ['계약고객 전원', '캐리어 · 어댑터 · 파우치 증정'],
        ],
    },
    {
        value: '예물',
        image: '/assets/benefits/jewelry.jpg',
        alt: '결혼 예물 커플링',
        title: '예물 혜택',
        details: [
            ['예물', '20~30% 할인'],
            ['양가 혼주', '귀걸이 및 브로치 증정'],
            ['고급', '예물함 증정'],
        ],
    },
    {
        value: '예복',
        image: '/assets/benefits/suit.jpg',
        alt: '신랑 예복 수트',
        title: '예복 혜택',
        details: [
            ['상담만 받아도', '넥타이 1개 증정'],
            ['촬영복 무료 대여', '커플 수트 · 컨셉 의상'],
            ['혼주(가족)', '파격 할인 · 수제화 증정'],
        ],
    },
    {
        value: '한복',
        image: '/assets/benefits/hanbok.jpg',
        alt: '한복을 입은 신부',
        title: '한복 혜택',
        details: [
            ['커플 한복 맞춤 시', '60만원 상당 촬영 한복 서비스'],
            ['신부 한복 맞춤 시', '신랑 한복 무료'],
            ['신랑 · 신부 · 양가 부모 한복 대여 시', '최대 30% 할인'],
        ],
    },
    {
        value: '가전',
        image: '/assets/benefits/appliance.jpg',
        alt: '혼수 가전 세탁기와 의류관리기',
        title: '가전 혜택',
        details: [
            ['금액대별', '특별 혜택가 (박람회 방문 시)'],
            ['금액대별 추가 포인트 적립', '현금처럼'],
            ['상담 시', '100% 사은품 지급'],
        ],
    },
    {
        value: '에스테틱',
        image: '/assets/benefits/aesthetic.jpg',
        alt: '얼굴 관리를 받는 신부 에스테틱',
        title: '신부신랑 관리케어',
        details: [['신부신랑 관리케어', '패키지 프로모션']],
    },
];

// "제주 웨딩홀 특별기획"
export const HALL_CONDITIONS = ['홀 인테리어(분위기)', '음식', '주차', '교통(위치)', '가성비(대관료/식대)', '보증인원'];

export const HALL_BENEFITS = [
    { title: '대관료 최대 할인 혜택', desc: '식대 추가 할인까지 박람회 한정 조건으로 안내합니다.' },
    { title: '추가 서비스 혜택', desc: '무료 시식, 플라워 샤워 등 추가 서비스를 챙겨드립니다.' },
    { title: '웨딩홀 타임존', desc: '실제 웨딩홀 공간의 골든타임 예약 현황을 확인하세요.' },
];

// Partner halls with their photo in public/assets/halls/ (replace a file to change the photo).
const hall = (name: string, file: string) => ({ name, image: `/assets/halls/${file}.jpg` });

export const HALLS = [
    hall('아젠토 피오레', 'argento-fiore'),
    hall('노팅힐', 'notting-hill'),
    hall('아라캐슬', 'ara-castle'),
    hall('애플가든', 'apple-garden'),
    hall('메종글래드', 'maison-glad'),
    hall('칼호텔', 'kal-hotel'),
    hall('더원호텔', 'the-one-hotel'),
    hall('라마다프라자', 'ramada-plaza'),
    hall('그라벨', 'gravel'),
    hall('엘리시안', 'elysian'),
    hall('오리엔탈호텔', 'oriental-hotel'),
    hall('캠퍼트리 호텔앤리조트', 'camphor-tree'),
    hall('다인오세아노 호텔', 'dine-oceano'),
    hall('아스타호텔', 'asta-hotel'),
    hall('소노벨', 'sonobell'),
    hall('퍼시픽', 'pacific'),
];

// "허니문 얼리버드 특가 프로모션": why book the honeymoon here.
export const HONEYMOON_REASONS = [
    { title: '현지에서 직접 운영하는 여행사', desc: '거품 없는 여행경비는 당연하고, 당신의 제일 안전한 보호자의 역할.' },
    { title: '제주에서 직접 운영하는 여행사', desc: '자본금이 튼튼한 회사에서 허니문을 한 번에 준비하고 케어합니다.' },
    { title: '여행 보험금 가입 여행사', desc: '여행자 보험 가입으로 마음 편안하고 안전한 여행!' },
    { title: '예산 플랜 맞춤 여행사', desc: '무조건 해야 하는 패키지보다 숙소 및 액티비티 상품 등을 원하는 대로.' },
];

// Given to every couple who books their honeymoon at the fair.
export const HONEYMOON_GIFTS = [
    { title: '캐리어', desc: '26인치 / 기내용' },
    { title: '멀티 어댑터', desc: '해외 전용' },
    { title: '여행용 파우치', desc: '6종 세트' },
    { title: '스타벅스 기프트카드', desc: '20,000원 (인증샷 전달 시)' },
];

// Listed next to the reservation form.
export const RSVP_PERKS = [
    `방문만 해도 ${VISIT_GIFT.name} 100% 증정`,
    '참가하신 모든 예신 드레스 무료 피팅',
    '계약 개수별 사은품 (최대 현금 50만원 페이백)',
    '웨딩홀 · 허니문 · 혼수까지 1:1 비교 상담',
];

// FAQ on the page and in the FAQPage markup. The first answer follows the admin-edited date and venue.
export function faqs({ event, location }: SiteContent) {
    return [
        {
            q: '제주웨딩박람회는 언제, 어디서 열리나요?',
            a: `이번 제주웨딩박람회는 ${event.dateMain} ${location.placeName}에서 열립니다${location.address1 ? ` (${location.address1})` : ''}. 페이지 아래 '오시는 길'에서 지도와 문의 전화를 확인하실 수 있습니다.`,
        },
        {
            q: '참가비가 있나요?',
            a: '제주웨딩박람회는 무료로 참가하실 수 있습니다. 미리 무료 참가신청을 해 두시면 담당자가 방문 일정을 확인해 드리고, 원하시는 분야의 상담을 준비해 둡니다.',
        },
        {
            q: '방문만 해도 사은품을 받을 수 있나요?',
            a: `네. 박람회에 방문하신 예비신랑신부님께 ${VISIT_GIFT.name}(${VISIT_GIFT.value})을 100% 증정합니다. 현장에서 계약하시면 계약 개수에 따라 스타벅스 5만원부터 현금 50만원 페이백까지 사은품이 추가됩니다.`,
        },
        {
            q: '어떤 업체를 만나볼 수 있나요?',
            a: `${PREMIUM_LIST}과 가전까지 결혼 준비에 필요한 분야의 업체가 한자리에 참여합니다. 참가하신 모든 예비신부님은 하이엔드 드레스를 무료로 피팅해 보실 수 있습니다.`,
        },
        {
            q: '제주 웨딩홀도 비교 상담받을 수 있나요?',
            a: '제주 전역의 제휴 웨딩홀을 홀 인테리어, 음식, 주차, 교통, 가성비(대관료·식대), 보증인원 6대 조건으로 비교해 드립니다. 대관료 할인과 식대 추가 할인, 무료 시식 등 박람회 한정 혜택도 함께 안내해 드립니다.',
        },
        {
            q: '결혼 날짜를 아직 정하지 못했는데 방문해도 되나요?',
            a: '물론입니다. 2027~2028년 결혼을 준비하시는 예비부부라면 날짜가 정해지지 않았어도 괜찮습니다. 예산과 원하시는 분위기를 말씀해 주시면 웨딩홀 일정부터 스드메, 허니문까지 순서대로 안내해 드립니다.',
        },
        {
            q: '꼭 계약해야 하나요?',
            a: '꼭 계약하실 필요는 없습니다. 충분히 상담받고 여러 업체의 조건을 비교해 보세요. 한 번뿐인 결혼 준비인 만큼 꼼꼼히 확인하고 결정하시는 것이 좋습니다.',
        },
    ];
}

// Consent notices shown under the reservation form checkboxes.
export type ConsentNotice = { label: string; value: string }[];

export const PRIVACY_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호, 결혼 예정 시기, 방문 희망일' },
    { label: '이용 목적', value: '제주웨딩박람회 참가신청 접수, 방문 일정 확인 및 상담 안내 연락' },
    { label: '보유 기간', value: '박람회 종료 후 1년까지 보관 후 파기 (삭제를 요청하시면 즉시 파기)' },
    { label: '동의 거부', value: '동의를 거부할 수 있으며, 거부 시 참가신청이 제한됩니다.' },
];

export const MARKETING_NOTICE: ConsentNotice = [
    { label: '수집 항목', value: '이름, 휴대폰 번호' },
    { label: '이용 목적', value: '웨딩 이벤트 혜택 및 박람회 일정 안내 (문자, 전화)' },
    { label: '보유 기간', value: '동의를 철회할 때까지' },
    { label: '동의 거부', value: '동의하지 않아도 참가신청은 가능합니다.' },
];
