// Building blocks shared by the landing page and the 404 page.
import Image from 'next/image';
import Link from 'next/link';
import { BENEFITS, NAV, WHY } from '../_content';

// Schema.org data for search engines; `<` is escaped so content can't close the tag.
export function JsonLd({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    );
}

// Sticky top bar. On phones the section links scroll sideways on a second row
// so the bar stays two rows tall instead of wrapping into three.
export function SiteHeader({ brand }: { brand: string }) {
    return (
        <header className="sticky top-0 z-20 border-b border-line bg-cream/90 backdrop-blur-[10px]">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-6 py-3.5">
                <Link href="/#top" className="order-1 flex items-baseline gap-2.5 text-ink hover:text-ink">
                    <span className="text-[18px] font-bold tracking-[.08em] text-primary-dark sm:text-xl">{brand}</span>
                    <span className="hidden text-[12px] tracking-[.18em] text-muted sm:inline">JEJU WEDDING FAIR</span>
                </Link>
                <nav
                    aria-label="페이지 내 이동"
                    className="order-3 flex w-full gap-[22px] overflow-x-auto text-sm whitespace-nowrap [scrollbar-width:none] md:order-2 md:w-auto"
                >
                    {NAV.map((n) => (
                        <Link key={n.href} href={`/${n.href}`} className="py-1 text-body">
                            {n.label}
                        </Link>
                    ))}
                </nav>
                <Link
                    href="/#rsvp"
                    className="order-2 rounded-full bg-primary-dark px-[18px] py-2.5 text-sm font-semibold text-white hover:bg-ink hover:text-white md:order-3"
                >
                    참가신청
                </Link>
            </div>
        </header>
    );
}

// Small label above a section title. `as="h2"` when it is the section's only heading.
export function Eyebrow({
    children,
    className = 'text-gold',
    as: Tag = 'div',
}: {
    children: React.ReactNode;
    className?: string;
    as?: 'div' | 'h2';
}) {
    return <Tag className={`m-0 text-[13px] font-normal tracking-[.3em] ${className}`}>{children}</Tag>;
}

export function SectionTitle({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <h2 className={`m-0 text-[clamp(30px,3.6vw,42px)] leading-[1.3] font-bold break-keep ${className}`}>{children}</h2>
    );
}

// "제주 웨딩페어의 품격": three reasons on the petal band under the hero.
export function WhySection() {
    return (
        <section id="about" className="bg-petal text-petal-ink">
            <div className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-10 px-6 py-[72px]">
                <div className="flex flex-col gap-3">
                    <Eyebrow className="text-petal-body">WHY JEJU WEDDING FAIR</Eyebrow>
                    <h2 className="m-0 text-[26px] leading-[1.45] font-bold text-petal-ink">
                        제주 예비부부가 인정한
                        <br />
                        제주 웨딩페어의 품격
                    </h2>
                </div>
                {WHY.map((w) => (
                    <div key={w.title} className="flex flex-col gap-2.5 border-t border-petal-ink/20 pt-5">
                        <div className="text-[32px] font-bold break-keep text-petal-ink">
                            {w.stat.split(w.highlight).map((part, i) => (
                                <span key={i}>
                                    {i > 0 && <span className="text-primary-dark">{w.highlight}</span>}
                                    {part}
                                </span>
                            ))}
                        </div>
                        <div className="font-semibold text-petal-ink">{w.title}</div>
                        <div className="text-sm leading-[1.7] break-keep text-petal-body">{w.desc}</div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export function BenefitsSection({ title }: { title: React.ReactNode }) {
    return (
        <section id="benefits" className="border-b border-line bg-paper">
            <div className="mx-auto max-w-[1100px] px-6 py-24">
                <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                    <div className="flex flex-col gap-3.5">
                        <Eyebrow>PREMIUM BENEFITS</Eyebrow>
                        <SectionTitle>{title}</SectionTitle>
                    </div>
                    <p className="m-0 max-w-[360px] text-[15px] leading-[1.7] break-keep text-muted">
                        스드메부터 웨딩홀 · 허니문 · 예물 · 예복 · 한복 · 가전까지, 제주웨딩박람회 현장에서 받을 수 있는 혜택입니다.
                    </p>
                </div>

                <div className="flex flex-col border-t border-ink">
                    {BENEFITS.map((b, i) => (
                        <div
                            key={b.title}
                            className="grid grid-cols-[minmax(0,1fr)_104px] items-start gap-x-4 border-b border-line py-6 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center sm:gap-x-10 sm:py-8"
                        >
                            {/* Photo on the right; the text comes first in reading order. */}
                            <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-[2px] bg-parchment">
                                <Image
                                    src={b.image}
                                    alt={`${b.value} 혜택`}
                                    fill
                                    sizes="(max-width: 640px) 104px, 220px"
                                    className="object-cover"
                                />
                            </div>
                            <div className="order-1 flex flex-col gap-1.5 sm:gap-2.5">
                                <div className="flex items-baseline gap-2.5">
                                    <span className="text-sm text-gold">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="text-[22px] leading-tight font-bold text-primary-dark sm:text-[28px]">
                                        {b.value}
                                    </span>
                                </div>
                                <h3 className="m-0 text-[17px] leading-snug font-bold break-keep sm:text-xl">{b.title}</h3>
                                <div className="text-sm leading-[1.7] break-keep text-body sm:text-[15px]">
                                    {/* Phones: one "· item" per line. Larger screens: a single "a · b · c" line. */}
                                    {b.details.map(([label, bold], j) => (
                                        <span key={j} className="block pl-3 -indent-3 sm:inline sm:pl-0 sm:indent-0">
                                            <span className={j === 0 ? 'sm:hidden' : undefined}>{' · '}</span>
                                            {label}
                                            {bold && (
                                                <>
                                                    {' '}
                                                    <b className="text-ink">{bold}</b>
                                                </>
                                            )}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function SiteFooter() {
    return (
        <footer className="bg-petal text-[13px] leading-[1.8] text-petal-body">
            <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-6 px-6 pt-12 pb-[120px]">
                <div className="flex flex-col gap-3">
                    <div className="text-lg font-bold tracking-[.08em] text-petal-ink">
                        제주웨딩박람회 <span className="ml-1 text-[12px] font-normal tracking-[.18em]">JEJU WEDDING FAIR</span>
                    </div>
                    <nav aria-label="제주웨딩박람회 바로가기">
                        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
                            {NAV.map((n) => (
                                <li key={n.href}>
                                    <Link href={`/${n.href}`} className="text-petal-ink hover:text-petal-ink">
                                        {n.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/#faq" className="text-petal-ink hover:text-petal-ink">
                                    자주 묻는 질문
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div>
                    제주웨딩박람회 · 운영 (주)반하다컨설팅 · 대표 이호진
                    <br />
                    사업자등록번호 199-86-00338 · 문의{' '}
                    <a href="tel:01088270696" className="text-petal-ink hover:text-petal-ink">
                        010-8827-0696
                    </a>
                    <br />
                    부산광역시 부산진구 자유평화로 11, 2층(범천동, 누리엔)
                    <br />© 2026 제주웨딩박람회.
                    <div>designed by {'dfill'}</div>
                </div>
            </div>
        </footer>
    );
}
