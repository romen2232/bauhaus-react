import { BarChartSoft, BottomNavSoft, CardSoft, DateStripSoft, DonutChartSoft, SwitchSoft } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { stay } from "../stay";

/** Paper ground for cards holding controls: ink text and an ink focus ring (CardSoft defaults to paper rings for charcoal). */
const PAPER_CONTROLS = "bg-bh-paper text-bh-ink [&_:focus-visible]:outline-bh-ink";

/** Product dashboard in Soft: charts on paper cards, charcoal cards for controls, a pill nav. */
export function DashboardSoft() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
        <CardSoft header={activity.header} className="bg-bh-paper text-bh-ink lg:col-span-2">
          <BarChartSoft title={activity.title} data={[...DASHBOARD.week]} height={180} />
        </CardSoft>
        <CardSoft header={sources.header} className="bg-bh-paper text-bh-ink">
          <DonutChartSoft title={sources.title} data={[...DASHBOARD.traffic]} />
        </CardSoft>
        <CardSoft header={schedule.header} className={`${PAPER_CONTROLS} lg:col-span-2`}>
          <div className="relative overflow-x-auto">
            <DateStripSoft label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
          </div>
        </CardSoft>
        <CardSoft header={settings.header} className={PAPER_CONTROLS}>
          <SwitchSoft label={settings.label} defaultSelected />
        </CardSoft>
      </div>
      <BottomNavSoft label={DASHBOARD.navLabel} showLabels className="mt-6" items={[...DASHBOARD.nav]} onClick={stay} />
    </>
  );
}
