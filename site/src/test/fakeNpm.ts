import type { FetchLike } from "../landing/hero/npmDownloads";

export const OURS = "git+https://github.com/romen2232/bauhaus-react.git";

export type FakePackage = { repository?: string; perDay?: number; downloadsStatus?: number };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

const DAY_MS = 86_400_000;

/** One entry per day of a `start:end` range, like api.npmjs.org. */
function days(range: string, perDay: number) {
  const [start, end] = range.split(":").map((d) => Date.parse(d)) as [number, number];
  const entries: { day: string; downloads: number }[] = [];
  for (let time = start; time <= end; time += DAY_MS) entries.push({ day: new Date(time).toISOString().slice(0, 10), downloads: perDay });
  return entries;
}

/** In-memory npm: packages that are not listed are unpublished (404). Records every request. */
export function fakeNpm(packages: Record<string, FakePackage>) {
  const urls: string[] = [];
  const inits: RequestInit[] = [];
  const fetch: FetchLike = async (url, init) => {
    urls.push(url);
    inits.push(init ?? {});
    const registry = url.startsWith("https://registry.npmjs.org/");
    const parts = url.split("/");
    const name = parts.at(registry ? -2 : -1)!;
    const pkg = packages[name];
    if (!pkg) return json({ error: "Not found" }, 404);
    if (registry) return json({ name, repository: { type: "git", url: pkg.repository ?? OURS } });
    return json({ downloads: days(parts.at(-2)!, pkg.perDay ?? 0) }, pkg.downloadsStatus);
  };
  return { fetch, urls, inits };
}
