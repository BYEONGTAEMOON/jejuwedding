import Image from 'next/image';

type Hall = { name: string; image: string };

// Same endless marquee as the honeymoon resorts (partners.tsx): each row's track holds the
// halls twice and slides by -50%; rows alternate direction and pause on hover.
const ROWS = 2;
const MIN_HALF_WIDTH = 1200;
const MIN_ITEM_WIDTH = 180;
const SECONDS_PER_ITEM = 4;

export function HallSlider({ halls }: { halls: Hall[] }) {
    const perRow = Math.ceil(halls.length / ROWS);
    const rows = Array.from({ length: ROWS }, (_, r) => halls.slice(r * perRow, (r + 1) * perRow)).filter(
        (row) => row.length,
    );

    return (
        <div className="flex flex-col gap-5">
            {rows.map((row, r) => {
                const repeat = Math.ceil(MIN_HALF_WIDTH / (row.length * MIN_ITEM_WIDTH));
                const items = Array.from({ length: repeat }, () => row).flat();
                return (
                    <div
                        key={r}
                        className="group overflow-hidden mask-x-from-92% mask-x-to-100% sm:motion-reduce:overflow-x-auto"
                    >
                        <ul
                            // Phones always auto-slide, even with reduced motion on; larger screens honour it.
                            className={`m-0 flex w-max list-none animate-marquee p-0 group-hover:[animation-play-state:paused] sm:motion-reduce:animate-none ${
                                r % 2 ? '[animation-direction:reverse]' : ''
                            }`}
                            style={{ animationDuration: `${items.length * SECONDS_PER_ITEM}s` }}
                        >
                            {[0, 1].map((half) =>
                                items.map((h, i) => {
                                    const hidden = half > 0 || i >= row.length;
                                    return (
                                        <li
                                            key={`${half}-${i}`}
                                            aria-hidden={hidden || undefined}
                                            className="w-[180px] flex-none pr-3 sm:w-[220px] sm:pr-4"
                                        >
                                            <figure className="m-0 flex flex-col border border-line bg-paper">
                                                <div className="relative aspect-[5/6] overflow-hidden bg-parchment">
                                                    <Image
                                                        src={h.image}
                                                        alt={hidden ? '' : `제주 웨딩홀 ${h.name}`}
                                                        fill
                                                        sizes="220px"
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <figcaption className="truncate px-2 py-3 text-center text-[15px] font-semibold">
                                                    {h.name}
                                                </figcaption>
                                            </figure>
                                        </li>
                                    );
                                }),
                            )}
                        </ul>
                    </div>
                );
            })}
        </div>
    );
}
