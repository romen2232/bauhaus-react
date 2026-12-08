import { downloadChart } from "./downloadChart";
import type { HeroKit } from "./heroKit";
import { PACKAGES, total, type DownloadHistory } from "./npmDownloads";

const format = (value: number) => value.toLocaleString("en-US");

const placeholder = (mark: string, text: string) => (
  <>
    <span aria-hidden="true">{mark}</span>
    <span className="sr-only">{text}</span>
  </>
);

type DownloadStatsProps = {
  /** `undefined` while loading. */
  history: DownloadHistory | undefined;
  /** The line chart of the current look. */
  Chart: HeroKit["Chart"];
};

/** The total of each package over a chart of the same data. */
export function DownloadStats({ history, Chart }: DownloadStatsProps) {
  const chart = history && downloadChart(history);
  return (
    <div className="flex flex-col gap-5">
      <dl className="flex flex-wrap gap-x-10 gap-y-4">
        {PACKAGES.map((name) => {
          const days = history?.[name];
          return (
            <div key={name} className="flex flex-col-reverse">
              <dt className="font-bh-mono text-sm">{name}</dt>
              <dd className="font-bh-display text-4xl font-bold">
                {!history ? placeholder("…", "Loading") : days ? format(total(days)) : placeholder("—", "Not available")}
              </dd>
            </div>
          );
        })}
      </dl>
      {/* Every state keeps the chart's height, so nothing moves when the data arrives. */}
      <div data-testid="hero-downloads-chart" className="min-h-60 min-w-0">
        {chart && <Chart title={chart.title} series={chart.series} height={160} formatValue={format} />}
        {chart === null && <p className="flex min-h-60 items-center justify-center text-center font-bh-body text-sm">No download history to chart.</p>}
      </div>
    </div>
  );
}
