/** Daily npm downloads of the published packages, read in the browser from npm's public APIs. */

export const PACKAGES = ["bauhaus-react", "bauhaus-react-native"] as const;
export type PackageName = (typeof PACKAGES)[number];

export type DailyDownloads = { day: string; downloads: number };

/** `null` means there is no trustworthy data: unpublished, not our package, or a request failed. */
export type DownloadHistory = Record<PackageName, DailyDownloads[] | null>;

export type FetchLike = (url: string, init?: { signal?: AbortSignal }) => Promise<Response>;

export const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

// Anyone can register a free name, so a package only counts when it points back to this repository.
const REPOSITORY = /github\.com[/:]romen2232\/bauhaus-react(\.git)?$/;
// Neither package was published before this day.
const FIRST_DAY = "2026-12-01";
// The downloads API serves at most 18 months per request; 540 days always fits inside that.
const CHUNK_DAYS = 540;
const DAY_MS = 86_400_000;

const dayOf = (time: number) => new Date(time).toISOString().slice(0, 10);
const cacheKey = (name: PackageName) => `bauhaus-react:npm-downloads:${name}`;

export const total = (days: DailyDownloads[]) => days.reduce((sum, entry) => sum + entry.downloads, 0);

function isDays(value: unknown): value is DailyDownloads[] {
  return (
    Array.isArray(value) &&
    value.every(
      (entry: Partial<DailyDownloads> | null) =>
        typeof entry?.day === "string" && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) && Number.isFinite(entry.downloads),
    )
  );
}

async function getJson<T>(fetch: FetchLike, url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return (await response.json()) as T;
}

async function fetchDays(fetch: FetchLike, name: PackageName, today: Date, signal: AbortSignal): Promise<DailyDownloads[] | null> {
  const latest = await getJson<{ repository?: { url?: string } }>(fetch, `https://registry.npmjs.org/${name}/latest`, signal);
  if (!REPOSITORY.test(latest.repository?.url ?? "")) return null;

  const last = Date.parse(dayOf(today.getTime()));
  const days: DailyDownloads[] = [];
  for (let start = Date.parse(FIRST_DAY); start <= last; start += CHUNK_DAYS * DAY_MS) {
    const end = Math.min(start + (CHUNK_DAYS - 1) * DAY_MS, last);
    const url = `https://api.npmjs.org/downloads/range/${dayOf(start)}:${dayOf(end)}/${name}`;
    const { downloads } = await getJson<{ downloads: unknown }>(fetch, url, signal);
    if (!isDays(downloads)) throw new Error(`Unexpected response ${url}`);
    days.push(...downloads);
  }
  return days.length > 0 ? days : null;
}

async function historyOf(read: (name: PackageName) => Promise<DailyDownloads[] | null>): Promise<DownloadHistory> {
  const entries = await Promise.all(PACKAGES.map(async (name) => [name, await read(name).catch(() => null)] as const));
  return Object.fromEntries(entries) as DownloadHistory;
}

/** Asks npm for both packages. Never rejects: a package that cannot be read is `null`. */
export function fetchDownloadHistory(fetch: FetchLike, today: Date, signal: AbortSignal): Promise<DownloadHistory> {
  return historyOf((name) => fetchDays(fetch, name, today, signal));
}

// Storage can be blocked, full or hold anything: every access may fail without affecting the page.
function readCache(storage: () => Storage, name: PackageName, now: number): DailyDownloads[] | null {
  try {
    const entry = JSON.parse(storage().getItem(cacheKey(name)) ?? "null") as { savedAt?: unknown; days?: unknown } | null;
    if (!entry || typeof entry.savedAt !== "number") return null;
    const age = now - entry.savedAt;
    return age >= 0 && age < CACHE_TTL_MS && isDays(entry.days) && entry.days.length > 0 ? entry.days : null;
  } catch {
    return null;
  }
}

function writeCache(storage: () => Storage, name: PackageName, now: number, days: DailyDownloads[]): void {
  try {
    storage().setItem(cacheKey(name), JSON.stringify({ savedAt: now, days }));
  } catch {
    // Not cached: the next visit asks npm again.
  }
}

/** `fetchDownloadHistory` behind a per-package cache that only ever holds successful results. */
export function loadDownloadHistory(options: {
  fetch: FetchLike;
  today: Date;
  signal: AbortSignal;
  storage: () => Storage;
}): Promise<DownloadHistory> {
  const { fetch, today, signal, storage } = options;
  const now = today.getTime();
  return historyOf(async (name) => {
    const cached = readCache(storage, name, now);
    if (cached) return cached;
    const days = await fetchDays(fetch, name, today, signal);
    if (days) writeCache(storage, name, now, days);
    return days;
  });
}
