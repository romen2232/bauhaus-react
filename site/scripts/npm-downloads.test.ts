// @vitest-environment node
import { fetchDownloadTotals, loadDownloadTotals, type FetchLike } from "./npm-downloads";

const OURS = "git+https://github.com/romen2232/bauhaus-react.git";
const TODAY = new Date("2026-12-07T15:00:00Z");
const NONE = { "bauhaus-react": null, "bauhaus-react-native": null };

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

type Fake = { created?: string; repository?: string; perChunk?: number; downloadsStatus?: number };

/** In-memory npm: one registry document per package and a fixed total per range request. */
function fakeNpm(packages: Record<string, Fake>) {
  const urls: string[] = [];
  const fetch: FetchLike = async (url) => {
    urls.push(url);
    const name = url.slice(url.lastIndexOf("/") + 1);
    const pkg = packages[name];
    if (!pkg) return json({ error: "Not found" }, 404);
    if (url.startsWith("https://registry.npmjs.org/")) {
      return json({ repository: { url: pkg.repository ?? OURS }, time: { created: pkg.created ?? "2026-11-01T10:00:00.000Z" } });
    }
    const half = (pkg.perChunk ?? 0) / 2;
    return json({ downloads: [{ downloads: half }, { downloads: half }] }, pkg.downloadsStatus);
  };
  return { fetch, urls };
}

const ranges = (urls: string[], name: string) =>
  urls.filter((u) => u.startsWith("https://api.npmjs.org/") && u.endsWith(`/${name}`)).map((u) => u.split("/").at(-2)!);

test("totals the downloads of each package separately", async () => {
  const npm = fakeNpm({ "bauhaus-react": { perChunk: 1200 }, "bauhaus-react-native": { perChunk: 34 } });
  await expect(fetchDownloadTotals(npm.fetch, TODAY)).resolves.toEqual({ "bauhaus-react": 1200, "bauhaus-react-native": 34 });
  expect(ranges(npm.urls, "bauhaus-react")).toEqual(["2026-11-01:2026-12-07"]);
});

test("splits a long history into contiguous chunks of at most 18 months and sums them", async () => {
  const npm = fakeNpm({ "bauhaus-react": { created: "2023-01-01T00:00:00.000Z", perChunk: 10 } });
  const totals = await fetchDownloadTotals(npm.fetch, TODAY);
  const chunks = ranges(npm.urls, "bauhaus-react").map((r) => r.split(":").map((d) => new Date(d)) as [Date, Date]);
  expect(chunks.length).toBeGreaterThan(1);
  expect(totals["bauhaus-react"]).toBe(10 * chunks.length);
  expect(chunks[0]![0]).toEqual(new Date("2023-01-01"));
  expect(chunks.at(-1)![1]).toEqual(new Date("2026-12-07"));
  chunks.forEach(([start, end], i) => {
    const limit = new Date(start);
    limit.setUTCMonth(limit.getUTCMonth() + 18);
    expect(end < limit).toBe(true);
    if (i > 0) expect(start.getTime() - chunks[i - 1]![1].getTime()).toBe(86_400_000);
  });
});

test("an unpublished package has no total", async () => {
  const npm = fakeNpm({ "bauhaus-react": { perChunk: 8 } });
  await expect(fetchDownloadTotals(npm.fetch, TODAY)).resolves.toEqual({ "bauhaus-react": 8, "bauhaus-react-native": null });
});

test("never counts an unrelated package that has the same name", async () => {
  const npm = fakeNpm({ "bauhaus-react": { repository: "git+https://github.com/someone/bauhaus-react.git", perChunk: 999 } });
  await expect(fetchDownloadTotals(npm.fetch, TODAY)).resolves.toEqual(NONE);
  expect(ranges(npm.urls, "bauhaus-react")).toEqual([]);
});

test("a failed range request gives no total rather than a partial one", async () => {
  const npm = fakeNpm({ "bauhaus-react": { perChunk: 5, downloadsStatus: 429 } });
  await expect(fetchDownloadTotals(npm.fetch, TODAY)).resolves.toEqual(NONE);
});

test("being offline gives no totals instead of throwing", async () => {
  const offline: FetchLike = () => Promise.reject(new TypeError("fetch failed"));
  await expect(fetchDownloadTotals(offline, TODAY)).resolves.toEqual(NONE);
});

test("requests carry no headers or body", async () => {
  const inits: object[] = [];
  const npm = fakeNpm({ "bauhaus-react": {} });
  await fetchDownloadTotals((url, init) => (inits.push(init ?? {}), npm.fetch(url, init)), TODAY);
  for (const init of inits) expect(Object.keys(init)).toEqual(["signal"]);
});

test.each([
  ["serve", {}],
  ["build", { NPM_DOWNLOADS: "off" }],
])("does not touch the network on %s with env %o", async (command, env) => {
  const npm = fakeNpm({ "bauhaus-react": { perChunk: 4 } });
  await expect(loadDownloadTotals({ command, env, fetch: npm.fetch, today: TODAY })).resolves.toEqual(NONE);
  expect(npm.urls).toEqual([]);
});

test("a build fetches the totals", async () => {
  const npm = fakeNpm({ "bauhaus-react": { perChunk: 4 } });
  const totals = await loadDownloadTotals({ command: "build", env: {}, fetch: npm.fetch, today: TODAY });
  expect(totals["bauhaus-react"]).toBe(4);
});
