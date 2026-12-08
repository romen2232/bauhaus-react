import { fakeNpm } from "../../test/fakeNpm";
import { CACHE_TTL_MS, fetchDownloadHistory, loadDownloadHistory, total, type FetchLike } from "./npmDownloads";

const TODAY = new Date("2026-12-07T15:00:00Z");
const NONE = { "bauhaus-react": null, "bauhaus-react-native": null };
const signal = new AbortController().signal;

const ranges = (urls: string[], name: string) =>
  urls.filter((u) => u.startsWith("https://api.npmjs.org/downloads/range/") && u.endsWith(`/${name}`)).map((u) => u.split("/").at(-2)!);

beforeEach(() => window.localStorage.clear());

describe("fetching", () => {
  test("totals the downloads of each package separately, from 2026-12-01 to today", async () => {
    const npm = fakeNpm({ "bauhaus-react": { perDay: 10 }, "bauhaus-react-native": { perDay: 3 } });
    const history = await fetchDownloadHistory(npm.fetch, TODAY, signal);
    expect(total(history["bauhaus-react"]!)).toBe(70);
    expect(total(history["bauhaus-react-native"]!)).toBe(21);
    expect(history["bauhaus-react"]![0]).toEqual({ day: "2026-12-01", downloads: 10 });
    expect(ranges(npm.urls, "bauhaus-react")).toEqual(["2026-12-01:2026-12-07"]);
  });

  test("asks the registry for the small latest document only", async () => {
    const npm = fakeNpm({ "bauhaus-react": {} });
    await fetchDownloadHistory(npm.fetch, TODAY, signal);
    expect(npm.urls.filter((u) => u.startsWith("https://registry.npmjs.org/")).sort()).toEqual([
      "https://registry.npmjs.org/bauhaus-react-native/latest",
      "https://registry.npmjs.org/bauhaus-react/latest",
    ]);
  });

  test("splits a long history into contiguous chunks of at most 18 months", async () => {
    const npm = fakeNpm({ "bauhaus-react": { perDay: 1 } });
    const history = await fetchDownloadHistory(npm.fetch, new Date("2030-03-15T00:00:00Z"), signal);
    const chunks = ranges(npm.urls, "bauhaus-react").map((r) => r.split(":").map((d) => new Date(d)) as [Date, Date]);
    expect(chunks.length).toBeGreaterThan(1);
    expect(chunks[0]![0]).toEqual(new Date("2026-12-01"));
    expect(chunks.at(-1)![1]).toEqual(new Date("2030-03-15"));
    chunks.forEach(([start, end], i) => {
      const limit = new Date(start);
      limit.setUTCMonth(limit.getUTCMonth() + 18);
      expect(end < limit).toBe(true);
      if (i > 0) expect(start.getTime() - chunks[i - 1]![1].getTime()).toBe(86_400_000);
    });
    const spanDays = (Date.parse("2030-03-15") - Date.parse("2026-12-01")) / 86_400_000 + 1;
    expect(history["bauhaus-react"]).toHaveLength(spanDays);
    expect(total(history["bauhaus-react"]!)).toBe(spanDays);
  });

  test("a published package with no downloads has a real zero", async () => {
    const npm = fakeNpm({ "bauhaus-react": { perDay: 0 } });
    const history = await fetchDownloadHistory(npm.fetch, TODAY, signal);
    expect(total(history["bauhaus-react"]!)).toBe(0);
  });

  test("an unpublished package has no history", async () => {
    const npm = fakeNpm({ "bauhaus-react": { perDay: 8 } });
    const history = await fetchDownloadHistory(npm.fetch, TODAY, signal);
    expect(history["bauhaus-react-native"]).toBeNull();
    expect(history["bauhaus-react"]).not.toBeNull();
  });

  test.each([
    "git+https://github.com/someone/bauhaus-react.git",
    "git+https://github.com/romen2232/bauhaus-react-fork.git",
    "",
  ])("never counts a same-named package whose repository is %j", async (repository) => {
    const npm = fakeNpm({ "bauhaus-react": { repository, perDay: 999 } });
    await expect(fetchDownloadHistory(npm.fetch, TODAY, signal)).resolves.toEqual(NONE);
    expect(ranges(npm.urls, "bauhaus-react")).toEqual([]);
  });

  test("a failed range request gives no history rather than a partial one", async () => {
    const npm = fakeNpm({ "bauhaus-react": { perDay: 5, downloadsStatus: 429 } });
    await expect(fetchDownloadHistory(npm.fetch, TODAY, signal)).resolves.toEqual(NONE);
  });

  test.each([{}, { downloads: "x" }, { downloads: [{ day: "2026-12-01" }] }])("a malformed range body %j gives no history", async (body) => {
    const npm = fakeNpm({ "bauhaus-react": {} });
    const broken: FetchLike = async (url, init) =>
      url.startsWith("https://api.npmjs.org/") ? new Response(JSON.stringify(body)) : npm.fetch(url, init);
    await expect(fetchDownloadHistory(broken, TODAY, signal)).resolves.toEqual(NONE);
  });

  test("being offline gives no history instead of throwing, and logs nothing", async () => {
    const error = vi.spyOn(console, "error");
    const warn = vi.spyOn(console, "warn");
    const offline: FetchLike = () => Promise.reject(new TypeError("fetch failed"));
    await expect(fetchDownloadHistory(offline, TODAY, signal)).resolves.toEqual(NONE);
    expect(error).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  test("requests carry only the abort signal, so they stay simple CORS requests", async () => {
    const npm = fakeNpm({ "bauhaus-react": {} });
    await fetchDownloadHistory(npm.fetch, TODAY, signal);
    for (const init of npm.inits) {
      expect(Object.keys(init)).toEqual(["signal"]);
      expect(init.signal).toBe(signal);
    }
  });
});

describe("cache", () => {
  const load = (fetch: FetchLike, now = TODAY, storage: () => Storage = () => window.localStorage) =>
    loadDownloadHistory({ fetch, today: now, signal, storage });
  const later = (ms: number) => new Date(TODAY.getTime() + ms);
  const both = () => fakeNpm({ "bauhaus-react": { perDay: 2 }, "bauhaus-react-native": { perDay: 1 } });

  test("is valid for 6 hours", () => {
    expect(CACHE_TTL_MS).toBe(6 * 60 * 60 * 1000);
  });

  test("a hit does not touch the network", async () => {
    const first = await load(both().fetch);
    const npm = both();
    await expect(load(npm.fetch, later(CACHE_TTL_MS - 1))).resolves.toEqual(first);
    expect(npm.urls).toEqual([]);
  });

  test("an expired entry is fetched again", async () => {
    await load(both().fetch);
    const npm = fakeNpm({ "bauhaus-react": { perDay: 9 }, "bauhaus-react-native": { perDay: 9 } });
    const history = await load(npm.fetch, later(CACHE_TTL_MS));
    expect(total(history["bauhaus-react"]!)).toBe(63);
    expect(npm.urls.length).toBeGreaterThan(0);
  });

  test("an entry saved in the future is ignored", async () => {
    await load(both().fetch);
    const npm = both();
    await load(npm.fetch, later(-60_000));
    expect(npm.urls.length).toBeGreaterThan(0);
  });

  test("never caches a failure: only the failed package is asked again", async () => {
    await load(fakeNpm({ "bauhaus-react": { perDay: 2 } }).fetch);
    const npm = both();
    const history = await load(npm.fetch);
    expect(total(history["bauhaus-react-native"]!)).toBe(7);
    expect(npm.urls.every((u) => u.includes("bauhaus-react-native"))).toBe(true);
  });

  test("a total failure stores nothing", async () => {
    await load(() => Promise.reject(new TypeError("fetch failed")));
    expect(window.localStorage.length).toBe(0);
  });

  test.each([
    "not json",
    "null",
    "{}",
    JSON.stringify({ savedAt: TODAY.getTime(), days: "x" }),
    JSON.stringify({ savedAt: TODAY.getTime(), days: [null] }),
    JSON.stringify({ savedAt: TODAY.getTime(), days: [{ day: "2026-12-01", downloads: "5" }] }),
    JSON.stringify({ savedAt: TODAY.getTime(), days: [{ day: "yesterday", downloads: 5 }] }),
    JSON.stringify({ savedAt: TODAY.getTime(), days: [] }),
  ])("a corrupt entry %s is fetched again and replaced", async (corrupt) => {
    await load(both().fetch);
    for (const key of Object.keys(window.localStorage)) window.localStorage.setItem(key, corrupt);
    const npm = both();
    const history = await load(npm.fetch);
    expect(total(history["bauhaus-react"]!)).toBe(14);
    expect(npm.urls.length).toBeGreaterThan(0);
    const again = both();
    await load(again.fetch);
    expect(again.urls).toEqual([]);
  });

  test("works when storage cannot be reached at all", async () => {
    const history = await load(both().fetch, TODAY, () => {
      throw new DOMException("denied", "SecurityError");
    });
    expect(total(history["bauhaus-react"]!)).toBe(14);
  });

  test("works when storage refuses to read or write", async () => {
    const full = {
      getItem: () => {
        throw new DOMException("denied", "SecurityError");
      },
      setItem: () => {
        throw new DOMException("full", "QuotaExceededError");
      },
    } as unknown as Storage;
    const history = await load(both().fetch, TODAY, () => full);
    expect(total(history["bauhaus-react"]!)).toBe(14);
  });
});
