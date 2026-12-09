// The site runs one fair, 제주웨딩박람회, served at "/". Content and reservations are still
// keyed by region ("jeju:event", reservation.region = 'jeju') so another city could be
// added later without moving data.
export const REGIONS = [{ id: 'jeju', label: '제주', en: 'JEJU' }] as const;

export type RegionId = (typeof REGIONS)[number]['id'];
export const DEFAULT_REGION: RegionId = 'jeju';

export const isRegion = (v: unknown): v is RegionId => REGIONS.some((r) => r.id === v);

export const regionInfo = (id: RegionId) => REGIONS.find((r) => r.id === id)!;

// The fair's page. With one fair it is the home page.
export const regionPath: (id: RegionId) => string = () => '/';

// Reservations saved by the earlier honeymoon-fair pages keep these region ids.
const LEGACY_REGIONS = [
    { id: 'daegu', label: '대구' },
    { id: 'ulsan', label: '울산' },
    { id: 'pohang', label: '포항' },
];

// Choices for the admin's reservation filter: the current fair, then the legacy ones.
export const REGION_FILTERS: { id: string; label: string }[] = [
    ...REGIONS,
    ...LEGACY_REGIONS.map((r) => ({ ...r, label: `${r.label} (이전 허니문박람회)` })),
];

export const isRegionFilter = (v: unknown): v is string => REGION_FILTERS.some((r) => r.id === v);

// Label for a stored reservation's region, including the legacy ones.
export const regionLabel = (id: string) =>
    isRegion(id) ? regionInfo(id).label : (LEGACY_REGIONS.find((r) => r.id === id)?.label ?? id);
