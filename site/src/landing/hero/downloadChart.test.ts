import { downloadChart } from "./downloadChart";
import type { DailyDownloads, DownloadHistory } from "./npmDownloads";

const DAY_MS = 86_400_000;

/** `count` consecutive days from 2026-12-01. */
const days = (count: number, perDay = 1): DailyDownloads[] =>
  Array.from({ length: count }, (_, i) => ({ day: new Date(Date.UTC(2026, 11, 1) + i * DAY_MS).toISOString().slice(0, 10), downloads: perDay }));

const history = (web: DailyDownloads[] | null, native: DailyDownloads[] | null = null): DownloadHistory => ({
  "bauhaus-react": web,
  "bauhaus-react-native": native,
});

const sum = (values: { value: number }[]) => values.reduce((s, v) => s + v.value, 0);

test("there is no chart without any history", () => {
  expect(downloadChart(history(null, null))).toBeNull();
});

test("a short history is plotted per day, one series per package", () => {
  const chart = downloadChart(history(days(3, 5), days(3, 2)))!;
  expect(chart.title).toBe("Downloads per day");
  expect(chart.series.map((s) => [s.id, s.label])).toEqual([
    ["bauhaus-react", "bauhaus-react"],
    ["bauhaus-react-native", "bauhaus-react-native"],
  ]);
  expect(chart.series[0]!.data).toEqual([
    { label: "Dec 1", value: 5 },
    { label: "Dec 2", value: 5 },
    { label: "Dec 3", value: 5 },
  ]);
});

test("only a package with history gets a series, and the title names it", () => {
  const chart = downloadChart(history(null, days(2)))!;
  expect(chart.series.map((s) => s.id)).toEqual(["bauhaus-react-native"]);
  expect(chart.title).toBe("Downloads per day of bauhaus-react-native");
});

test("stays per day up to 31 days", () => {
  const chart = downloadChart(history(days(31)))!;
  expect(chart.title).toMatch(/per day/);
  expect(chart.series[0]!.data).toHaveLength(31);
});

test("switches to weeks past 31 days, ending on the latest day and losing no downloads", () => {
  // 2026-12-01 .. 2027-01-01: four full weeks counted back from the end, plus a 4-day first bucket.
  const chart = downloadChart(history(days(32)))!;
  expect(chart.title).toBe("Downloads per week of bauhaus-react");
  const data = chart.series[0]!.data;
  expect(data.map((d) => d.value)).toEqual([4, 7, 7, 7, 7]);
  expect(sum(data)).toBe(32);
});

test("labels stay unique once the history spans more than one year", () => {
  const chart = downloadChart(history(days(500)))!;
  const labels = chart.series[0]!.data.map((d) => d.label);
  expect(new Set(labels).size).toBe(labels.length);
  expect(labels[0]).toBe("Dec 1, 2026");
});

test("both packages share the same weeks even when one history is a day older", () => {
  const chart = downloadChart(history(days(39), days(40)))!;
  const [web, native] = chart.series;
  expect(web!.data.map((d) => d.label)).toEqual(native!.data.map((d) => d.label));
  expect(sum(web!.data)).toBe(39);
  expect(sum(native!.data)).toBe(40);
});

describe("days npm has not counted yet", () => {
  const labels = (chart: DownloadHistory) => downloadChart(chart)!.series[0]!.data.map((d) => d.label);
  const withZeros = (count: number, zeros: number) => days(count, 5).map((d, i) => (i < count - zeros ? d : { ...d, downloads: 0 }));

  test.each([1, 2])("leaves out the newest %i days while they are still zero", (zeros) => {
    expect(labels(history(withZeros(8, zeros), withZeros(8, zeros)))).toHaveLength(8 - zeros);
  });

  test("keeps older zeros, which are real", () => {
    expect(labels(history(withZeros(8, 4)))).toHaveLength(6);
  });

  test("keeps a day that any package already has a count for", () => {
    expect(labels(history(withZeros(8, 2), days(8, 1)))).toHaveLength(8);
  });

  test("always keeps the first day", () => {
    expect(labels(history(days(2, 0)))).toEqual(["Dec 1"]);
  });

  test("so the newest week is not summed short", () => {
    const chart = downloadChart(history(withZeros(40, 2)))!;
    expect(chart.series[0]!.data.at(-1)!.value).toBe(35);
  });
});
