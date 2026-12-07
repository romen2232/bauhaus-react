/** Total npm downloads of the published packages, read at build time and baked into the site. */

export const PACKAGES = ["bauhaus-react", "bauhaus-react-native"] as const;

/** `null` means there is no trustworthy total: unpublished, not our package, or the request failed. */
export type DownloadTotals = Record<(typeof PACKAGES)[number], number | null>;

export type FetchLike = (url: string, init?: { signal?: AbortSignal }) => Promise<Response>;

export const NO_DOWNLOADS: DownloadTotals = { "bauhaus-react": null, "bauhaus-react-native": null };

// Anyone can register a free name, so a package only counts when it points back to this repository.
const REPOSITORY = /github\.com[/:]romen2232\/bauhaus-react(\.git)?$/;
// The downloads API serves at most 18 months per request; 540 days always fits inside that.
const CHUNK_DAYS = 540;
const TIMEOUT_MS = 10_000;
const DAY_MS = 86_400_000;

const day = (time: number) => new Date(time).toISOString().slice(0, 10);

async function getJson<T>(fetch: FetchLike, url: string): Promise<T> {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return (await response.json()) as T;
}

async function totalFor(fetch: FetchLike, name: string, today: Date): Promise<number | null> {
  const pkg = await getJson<{ repository?: { url?: string }; time: { created: string } }>(fetch, `https://registry.npmjs.org/${name}`);
  if (!REPOSITORY.test(pkg.repository?.url ?? "")) return null;

  const last = Date.parse(day(today.getTime()));
  let total = 0;
  for (let start = Date.parse(day(Date.parse(pkg.time.created))); start <= last; start += CHUNK_DAYS * DAY_MS) {
    const end = Math.min(start + (CHUNK_DAYS - 1) * DAY_MS, last);
    const range = await getJson<{ downloads: { downloads: number }[] }>(
      fetch,
      `https://api.npmjs.org/downloads/range/${day(start)}:${day(end)}/${name}`,
    );
    for (const entry of range.downloads) total += entry.downloads;
  }
  return total;
}

export async function fetchDownloadTotals(fetch: FetchLike, today: Date): Promise<DownloadTotals> {
  const entries = await Promise.all(PACKAGES.map(async (name) => [name, await totalFor(fetch, name, today).catch((error: unknown) => {
    console.warn(`npm downloads unavailable for ${name}: ${String(error)}`);
    return null;
  })]));
  return Object.fromEntries(entries) as DownloadTotals;
}

/** Only a production build asks npm; `NPM_DOWNLOADS=off` keeps a build off the network. */
export async function loadDownloadTotals(options: {
  command: string;
  env: Record<string, string | undefined>;
  fetch: FetchLike;
  today: Date;
}): Promise<DownloadTotals> {
  if (options.command !== "build" || options.env.NPM_DOWNLOADS === "off") return NO_DOWNLOADS;
  return fetchDownloadTotals(options.fetch, options.today);
}
