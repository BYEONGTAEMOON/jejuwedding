import Image from 'next/image';
import { Faq } from './faq';
import { HallSlider } from './hall-slider';
import { Partners } from './partners';
import { ReservationProvider } from './reservation-context';
import { ReviewSlider } from './review-slider';
import { RsvpForm } from './rsvp-form';
import { BenefitsSection, Eyebrow, JsonLd, SectionTitle, SiteFooter, SiteHeader, WhySection } from './sections';
import { StickyCta } from './sticky-cta';
import { Ticker } from './ticker';
import {
    faqs,
    GIFT_TIERS,
    HALL_BENEFITS,
    HALL_CONDITIONS,
    HALLS,
    HONEYMOON_GIFTS,
    HONEYMOON_REASONS,
    RSVP_PERKS,
    VISIT_GIFT,
} from '../_content';
// Static import: the URL carries a content hash, so replacing the file always shows the new image.
// Used unless an image was uploaded from the admin (hero.image).
import heroImage from '@/public/assets/hero.jpg';
import { getSiteContent } from '@/lib/content';
import { DEFAULT_REGION } from '@/lib/regions';
import { fairDates, homeJsonLd, kstToday } from '@/lib/seo';
import { googleMapEmbedUrl, naverMapUrl, tickerText } from '@/lib/site-content';

const pad2 = (n: number) => String(n).padStart(2, '0');

// Centered eyebrow + title (+ optional paragraph) used by most sections.
function SectionHead({
    eyebrow,
    title,
    children,
}: {
    eyebrow: string;
    title: React.ReactNode;
    children?: React.ReactNode;
}) {
    return (
        <div className="mb-12 flex flex-col items-center gap-3.5 text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <SectionTitle>{title}</SectionTitle>
            {children && (
                <p className="m-0 max-w-[620px] text-[15px] leading-[1.7] break-keep text-balance text-muted">
                    {children}
                </p>
            )}
        </div>
    );
}

// Bordered card with a big faded label on top ("01", "2개" …).
function NumberCard({ mark, title, desc }: { mark: string; title: string; desc: string }) {
    return (
        <div className="flex flex-col gap-2 border border-line bg-paper p-6">
            <div className="text-4xl font-bold text-primary/30">{mark}</div>
            <h3 className="m-0 mt-2 text-lg leading-[1.4] font-bold break-keep">{title}</h3>
            <div className="text-sm leading-[1.6] break-keep text-muted">{desc}</div>
        </div>
    );
}

// The whole landing page, served at "/".
export async function Landing() {
    const region = DEFAULT_REGION;
    const [content, today] = await Promise.all([getSiteContent(region), kstToday()]);
    const { event, hero, reviews, seats, location, form, ticker, partners } = content;
    const seatsPct = `${Math.round(((seats.total - seats.left) / seats.total) * 100)}%`;
    const year = fairDates(event.dateMain, today)?.startDate.slice(0, 4);
    // Until the admin fills in the venue it reads "… (추후 안내)".
    const venueKnown = !location.placeName.includes('추후');

    return (
        <ReservationProvider>
            <div className="min-h-screen bg-cream">
                {/* Keyboard and screen-reader users can jump past the ticker and header. */}
                <a
                    href="#main"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
                >
                    본문 바로가기
                </a>
                {ticker.enabled && <Ticker items={ticker.entries.map(tickerText)} />}

                <SiteHeader brand={event.brand} />

                <JsonLd data={homeJsonLd(content, today)} />

                <main id="main">
                    {/* Hero */}
                    <section
                        id="top"
                        className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-center gap-14 px-6 pt-12 pb-[72px]"
                    >
                        {/* Every block sits on the same 28px rhythm and spans the full column width. */}
                        <div className="flex flex-col gap-7">
                            <div className="flex flex-col gap-3.5">
                                {event.titleLine1 && (
                                    <div className="text-[13px] tracking-[.32em] text-mauve">{event.titleLine1}</div>
                                )}
                                <h1 className="m-0 text-[clamp(38px,5.6vw,68px)] leading-[1.08] font-bold tracking-[-.025em]">
                                    {/* `eyebrow` is the title's first line, e.g. "27~28년 최대규모". */}
                                    {event.eyebrow && <span className="block break-keep">{event.eyebrow} </span>}
                                    <span className="block">
                                        <span className="text-primary-dark">{event.titleAccent}</span> {event.titleRest}
                                    </span>
                                </h1>
                            </div>
                            <p className="m-0 text-[17px] leading-[1.75] whitespace-pre-line break-keep text-body text-pretty">
                                {event.subtitle}
                            </p>

                            <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-5 rounded border border-line bg-paper p-6">
                                <div className="flex flex-col gap-1.5">
                                    <div className="text-xs font-semibold tracking-[.12em] text-gold">DATE</div>
                                    <div className="text-lg font-semibold">{event.dateMain}</div>
                                    {(year || event.dateSub) && (
                                        <div className="text-[13px] text-muted">
                                            {[year && `${year}년`, event.dateSub].filter(Boolean).join(' · ')}
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-1.5">
                                    <div className="text-xs font-semibold tracking-[.12em] text-gold">PLACE</div>
                                    <div className="text-lg font-semibold">{location.placeName}</div>
                                    <div className="text-[13px] text-muted">{location.address1}</div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-2.5">
                                <div className="flex justify-between text-[13px] text-body">
                                    <span>사전 참가신청 {seats.total}팀 한정</span>
                                    <span>
                                        잔여 <strong className="text-primary-dark">{seats.left}석</strong>
                                    </span>
                                </div>
                                <div className="h-1 overflow-hidden rounded-[2px] bg-line">
                                    <div className="h-full bg-primary" style={{ width: seatsPct }} />
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <a
                                    href="#rsvp"
                                    className="rounded bg-primary px-8 py-[17px] text-base font-semibold text-white shadow-[0_10px_24px_-12px_rgba(189,76,75,.6)] hover:bg-primary-dark hover:text-white"
                                >
                                    무료 참가신청하기
                                </a>
                                <a
                                    href="#benefits"
                                    className="rounded border border-taupe px-7 py-4 text-base font-semibold text-primary-dark hover:bg-paper"
                                >
                                    혜택 먼저 보기
                                </a>
                            </div>
                        </div>

                        <div className="relative aspect-[4/5] max-h-[720px] w-full justify-self-center">
                            <Image
                                src={hero.image || heroImage}
                                alt={hero.alt}
                                fill
                                preload
                                sizes="(max-width: 1000px) 100vw, 560px"
                                className="rounded-[200px_200px_4px_4px] object-cover"
                            />
                        </div>
                    </section>

                    <WhySection />

                    <BenefitsSection title="신랑 · 신부님만을 위한 프리미엄 혜택" />

                    {/* Gifts: the visit gift on its own, then the contract tiers as a separate block. */}
                    <section id="gift" className="mx-auto flex max-w-[1200px] flex-col gap-20 px-6 py-24">
                        <div className="grid items-center gap-8 border border-line bg-paper p-[clamp(24px,5vw,56px)] md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-12">
                            <div className="flex flex-col gap-4">
                                <Eyebrow>VISIT GIFT</Eyebrow>
                                <SectionTitle>방문만 해도 선물 100% 증정</SectionTitle>
                                <p className="m-0 text-[15px] leading-[1.7] break-keep text-muted">
                                    제주웨딩박람회에 방문하신 예비신랑신부님 모두에게 드립니다.
                                </p>
                                <a
                                    href="#rsvp"
                                    className="mt-2 self-start rounded bg-primary px-7 py-4 text-base font-semibold text-white hover:bg-primary-dark hover:text-white"
                                >
                                    무료 참가신청하기
                                </a>
                            </div>
                            <div className="flex flex-col items-center gap-2 rounded bg-petal px-6 pt-8 pb-9 text-center text-petal-ink">
                                <span className="text-[13px] font-semibold tracking-[.2em] text-petal-body">방문 고객 전원</span>
                                <div className="relative my-3 h-[clamp(180px,22vw,240px)] w-full">
                                    <Image
                                        src={VISIT_GIFT.image}
                                        alt={VISIT_GIFT.alt}
                                        fill
                                        sizes="200px"
                                        className="object-contain drop-shadow-[0_14px_18px_rgba(87,33,31,.18)]"
                                    />
                                </div>
                                <h3 className="m-0 text-[clamp(26px,3vw,34px)] leading-tight font-bold break-keep">
                                    {VISIT_GIFT.name}
                                </h3>
                                <span className="text-[17px] font-semibold text-primary-dark">({VISIT_GIFT.value})</span>
                            </div>
                        </div>

                        <div>
                            <SectionHead eyebrow="CONTRACT GIFT" title="인기 선물 사은품 축제">
                                박람회 현장에서 계약하신 개수에 따라 사은품을 드립니다.
                            </SectionHead>
                            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:gap-4 lg:grid-cols-4">
                                {GIFT_TIERS.map((t) => (
                                    <li key={t.count} className="flex flex-col border border-line bg-paper">
                                        {/* The photos sit on the same light grey as their own background. */}
                                        <div className="relative aspect-[4/3] bg-[#f8f8f8]">
                                            <Image
                                                src={t.image}
                                                alt={t.alt}
                                                fill
                                                sizes="(max-width: 1024px) 50vw, 280px"
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col items-center gap-2.5 px-3 py-6 text-center sm:py-7">
                                            <span className="rounded-full border border-primary px-3.5 py-1 text-[13px] font-semibold text-primary-dark">
                                                {t.count} 계약 시
                                            </span>
                                            <h3 className="m-0 text-[clamp(16px,2vw,21px)] leading-snug font-bold break-keep">
                                                {t.gift}
                                            </h3>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* RSVP */}
                    <section id="rsvp" className="bg-primary-dark">
                        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-14 px-6 py-24">
                            <div className="flex flex-col gap-5 text-white/90">
                                <div className="text-[30px] font-semibold text-champagne">Save the date</div>
                                <h2 className="m-0 text-[clamp(32px,4vw,48px)] leading-[1.3] font-bold text-white">
                                    박람회 무료 참가신청
                                </h2>
                                <p className="m-0 max-w-[400px] text-base leading-[1.75] break-keep text-white/80">
                                    <b className="text-white">
                                        {event.dateMain} · {location.placeName}
                                    </b>
                                    <br />
                                    참가신청을 남겨 주시면 담당자가 방문 일정을 확인하고 원하시는 분야의 상담을 준비해
                                    드립니다.
                                </p>
                                <ul className="m-0 mt-2 flex list-none flex-col gap-2.5 p-0 text-[15px] text-white/90">
                                    {RSVP_PERKS.map((item) => (
                                        <li key={item} className="flex gap-2.5 break-keep">
                                            <span className="text-champagne">✓</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded bg-paper p-[clamp(24px,4vw,40px)] shadow-[0_30px_60px_-30px_rgba(0,0,0,.5)]">
                                <RsvpForm region={region} weddingMonths={form.weddingMonths} visitDays={form.visitDays} />
                            </div>
                        </div>
                    </section>

                    {/* Wedding halls */}
                    <section id="hall" className="bg-sand">
                        <div className="mx-auto max-w-[1200px] px-6 py-24">
                            <SectionHead eyebrow="WEDDING HALL" title="제주 웨딩홀 특별기획">
                                웨딩홀 선택 6대 조건으로 제주 전역의 제휴 웨딩홀을 한자리에서 비교해 드립니다.
                            </SectionHead>
                            <ul className="m-0 mb-10 flex list-none flex-wrap justify-center gap-2 p-0">
                                {HALL_CONDITIONS.map((c, i) => (
                                    <li
                                        key={c}
                                        className="rounded-full border border-taupe bg-paper px-4 py-2 text-sm break-keep text-body"
                                    >
                                        <span className="mr-1.5 text-gold">{pad2(i + 1)}</span>
                                        {c}
                                    </li>
                                ))}
                            </ul>
                            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
                                {HALL_BENEFITS.map((b, i) => (
                                    <NumberCard key={b.title} mark={pad2(i + 1)} title={b.title} desc={b.desc} />
                                ))}
                            </div>
                            <div className="mt-12 flex flex-col gap-4">
                                <h3 className="m-0 text-center text-[13px] font-semibold tracking-[.2em] text-mauve">
                                    PARTNER HALLS · 제휴 웨딩홀
                                </h3>
                                <HallSlider halls={HALLS} />
                            </div>
                        </div>
                    </section>

                    {/* Honeymoon */}
                    <section id="honeymoon" className="mx-auto max-w-[1200px] px-6 pt-24 pb-12 sm:pb-14">
                        <SectionHead eyebrow="EARLY BIRD" title="허니문 얼리버드 특가 프로모션">
                            발리, 유럽, 몰디브, 하와이, 푸켓, 칸쿤, 괌, 모리셔스 등 인기 지역 총출동. 커플 최대 할인에 서비스
                            보장제로 안심여행을 보장합니다.
                        </SectionHead>
                        <div className="mb-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
                            {HONEYMOON_REASONS.map((r, i) => (
                                <NumberCard key={r.title} mark={pad2(i + 1)} title={r.title} desc={r.desc} />
                            ))}
                        </div>
                        <Partners categories={partners} />
                        <div className="mt-14 flex flex-col gap-4">
                            <h3 className="m-0 text-center text-[13px] font-semibold tracking-[.2em] text-mauve">
                                계약고객 전원증정
                            </h3>
                            <ul className="m-0 grid list-none grid-cols-2 border-t border-l border-line p-0 md:grid-cols-4">
                                {HONEYMOON_GIFTS.map((g) => (
                                    <li
                                        key={g.title}
                                        className="flex flex-col gap-1 border-r border-b border-line bg-paper px-4 py-6 text-center"
                                    >
                                        <span className="text-[17px] font-bold break-keep">{g.title}</span>
                                        <span className="text-[13px] break-keep text-muted">{g.desc}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Reviews: only once the admin has added some. */}
                    {reviews.length > 0 && (
                        <section id="reviews" className="bg-sand">
                            <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-6 py-24">
                                <div className="flex flex-col items-center gap-3.5 text-center">
                                    <Eyebrow>REVIEWS</Eyebrow>
                                    <SectionTitle>참가 고객 후기</SectionTitle>
                                </div>
                                <ReviewSlider reviews={reviews} />
                            </div>
                        </section>
                    )}

                    {/* FAQ */}
                    <section id="faq" className="mx-auto max-w-[900px] px-6 pt-12 pb-24 sm:pt-14">
                        <div className="mb-10 flex flex-col items-center gap-3.5 text-center">
                            <Eyebrow>FAQ</Eyebrow>
                            <SectionTitle className="leading-normal">자주 묻는 질문</SectionTitle>
                        </div>
                        <Faq items={faqs(content)} />
                    </section>

                    {/* Location */}
                    <section id="location" className="bg-sand">
                        <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))] gap-10 px-6 py-24">
                            <div className="flex flex-col gap-7">
                                <div className="flex flex-col gap-3.5">
                                    <Eyebrow>LOCATION</Eyebrow>
                                    <SectionTitle className="leading-normal">오시는 길</SectionTitle>
                                    {venueKnown && (
                                        <p className="m-0 text-[15px] leading-[1.7] break-keep text-muted">
                                            제주웨딩박람회는 {location.placeName}에서 열립니다.
                                        </p>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="text-[13px] font-semibold tracking-widest text-mauve">ADDRESS</div>
                                    <div className="text-[17px] leading-[1.6]">
                                        {location.address1}
                                        {location.address2 && (
                                            <>
                                                <br />
                                                {location.address2}
                                            </>
                                        )}
                                    </div>
                                    {location.addressNote && (
                                        <div className="text-sm leading-[1.7] text-muted">{location.addressNote}</div>
                                    )}
                                </div>
                                <div className="flex flex-col gap-2 border-t border-taupe pt-6">
                                    <div className="text-[13px] font-semibold tracking-widest text-mauve">
                                        Customer Service Center
                                    </div>
                                    {location.phone && (
                                        <div className="text-[15px] leading-[1.7]">
                                            <b>문의</b> ·{' '}
                                            <a href={`tel:${location.phone.replace(/\D/g, '')}`} className="text-ink">
                                                {location.phone}
                                            </a>
                                        </div>
                                    )}
                                    {location.hours && (
                                        <div className="text-[15px] leading-[1.7]">
                                            <b>운영시간</b> · {location.hours}
                                        </div>
                                    )}
                                    {location.notice && (
                                        <div className="text-sm leading-[1.7] text-primary-dark">{location.notice}</div>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-2.5">
                                    <a
                                        href={naverMapUrl(location)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded border border-taupe bg-paper px-5 py-[13px] text-sm font-semibold text-ink"
                                    >
                                        네이버 지도
                                    </a>
                                    {location.tmapUrl && (
                                        <a
                                            href={location.tmapUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="rounded border border-taupe bg-paper px-5 py-[13px] text-sm font-semibold text-ink"
                                        >
                                            TMAP
                                        </a>
                                    )}
                                    <a
                                        href="#rsvp"
                                        className="rounded bg-primary px-5 py-[13px] text-sm font-semibold text-white hover:bg-primary-dark hover:text-white"
                                    >
                                        무료 참가신청
                                    </a>
                                </div>
                            </div>
                            <div className="min-h-[420px] overflow-hidden rounded bg-parchment">
                                <iframe
                                    title="제주웨딩박람회 위치 지도"
                                    src={googleMapEmbedUrl(location.mapQuery)}
                                    loading="lazy"
                                    className="block size-full min-h-[420px] border-0 [filter:grayscale(.2)]"
                                />
                            </div>
                        </div>
                    </section>
                </main>

                <SiteFooter />

                <StickyCta seatsLeft={seats.left} />
            </div>
        </ReservationProvider>
    );
}
