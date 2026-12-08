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

test("switches to weeks past 31 days, counted back from the latest day, leaving out the partial oldest week", () => {
  // 2026-12-01 .. 2027-01-01: four whole weeks, and 4 older days that are not a week.
  const chart = downloadChart(history(days(32)))!;
  expect(chart.title).toBe("Downloads per week of bauhaus-react");
  expect(chart.series[0]!.data).toEqual([
    { label: "Week of Dec 5", value: 7 },
    { label: "Week of Dec 12", value: 7 },
    { label: "Week of Dec 19", value: 7 },
    { label: "Week of Dec 26", value: 7 },
  ]);
});

test("keeps the oldest week when it is whole", () => {
  expect(downloadChart(history(days(35)))!.series[0]!.data[0]).toEqual({ label: "Week of Dec 1", value: 7 });
});

test("stays per week up to 26 weeks", () => {
  const chart = downloadChart(history(days(182)))!;
  expect(chart.title).toMatch(/per week/);
  expect(chart.series[0]!.data).toHaveLength(26);
});

test("switches to calendar months past 26 weeks, leaving out the unfinished month", () => {
  // 2026-12-01 .. 2027-06-01
  const chart = downloadChart(history(days(183)))!;
  expect(chart.title).toBe("Downloads per month of bauhaus-react");
  expect(chart.series[0]!.data).toEqual([
    { label: "Dec 2026", value: 31 },
    { label: "Jan 2027", value: 31 },
    { label: "Feb 2027", value: 28 },
    { label: "Mar 2027", value: 31 },
    { label: "Apr 2027", value: 30 },
    { label: "May 2027", value: 31 },
  ]);
});

test("keeps a month once its last day is in", () => {
  // 2026-12-01 .. 2027-06-30
  expect(downloadChart(history(days(212)))!.series[0]!.data.at(-1)).toEqual({ label: "Jun 2027", value: 30 });
});

test.each([31, 182, 365, 900])("never plots more than 31 points for %i days of history", (count) => {
  const labels = downloadChart(history(days(count)))!.series[0]!.data.map((d) => d.label);
  expect(labels.length).toBeLessThanOrEqual(31);
  expect(new Set(labels).size).toBe(labels.length);
});

test("ends both packages on the same day when one history is a day older, so no week is short", () => {
  const chart = downloadChart(history(days(39), days(40)))!;
  const [web, native] = chart.series;
  expect(web!.data).toEqual(native!.data);
  expect(web!.data.every((d) => d.value === 7)).toBe(true);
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
