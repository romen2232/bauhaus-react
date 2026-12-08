import { downloadChart } from "./downloadChart";
import type { HeroKit } from "./heroKit";
import { PACKAGES, total, type DownloadHistory } from "./npmDownloads";

const format = (value: number) => value.toLocaleString("en-US");

// The packages differ by dash pattern, not only colour. Round line ends close the gaps of that pattern.
const FLAT_ENDS = "[&_[data-chart-line]]:[stroke-linecap:butt] [&_[data-chart-legend]_line]:[stroke-linecap:butt]";
// The last axis label can be wider than the room left of the plot's edge; let it use the card's padding.
const WHOLE_LABELS = "[&_svg]:overflow-visible";
// On a narrow chart the dots merge and bury the line, so they are only drawn when there is no line yet.
const NO_DOTS = "[&_[data-chart-mark]]:hidden";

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
  const hasLines = chart?.series.every((s) => s.data.length > 1);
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
        {chart && (
          <Chart
            title={chart.title}
            series={chart.series}
            height={160}
            formatValue={format}
            className={[FLAT_ENDS, WHOLE_LABELS, hasLines && NO_DOTS].filter(Boolean).join(" ")}
          />
        )}
        {chart === null && <p className="flex min-h-60 items-center justify-center text-center font-bh-body text-sm">No download history to chart.</p>}
      </div>
    </div>
  );
}
