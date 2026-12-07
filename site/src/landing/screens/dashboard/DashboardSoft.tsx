import type { ReactNode } from "react";
import { BarChartSoft, BottomNavSoft, CardSoft, DateStripSoft, DonutChartSoft, SwitchSoft } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { useSections, type Panel } from "./useSections";

/** Paper ground for cards holding controls: ink text and an ink focus ring (CardSoft defaults to paper rings for charcoal). */
const PAPER_CONTROLS = "bg-bh-paper text-bh-ink [&_:focus-visible]:outline-bh-ink";

/** Product dashboard in Soft: every card on paper (neutral Soft fills are charcoal, so they need a light ground), a pill nav. */
export function DashboardSoft() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  const { panels, items } = useSections();
  const cards: Record<Panel, ReactNode> = {
    activity: (
      <CardSoft key="activity" header={activity.header} className="bg-bh-paper text-bh-ink lg:col-span-2">
        <BarChartSoft title={activity.title} data={[...DASHBOARD.week]} height={180} />
      </CardSoft>
    ),
    sources: (
      <CardSoft key="sources" header={sources.header} className="bg-bh-paper text-bh-ink">
        <DonutChartSoft title={sources.title} data={[...DASHBOARD.traffic]} />
      </CardSoft>
    ),
    schedule: (
      <CardSoft key="schedule" header={schedule.header} className={`${PAPER_CONTROLS} lg:col-span-2`}>
        <div className="relative overflow-x-auto">
          <DateStripSoft label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
        </div>
      </CardSoft>
    ),
    settings: (
      <CardSoft key="settings" header={settings.header} className={PAPER_CONTROLS}>
        <SwitchSoft label={settings.label} defaultSelected />
      </CardSoft>
    ),
  };
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
        {panels.map((panel) => cards[panel])}
      </div>
      <BottomNavSoft label={DASHBOARD.navLabel} showLabels className="mt-6" items={items} />
    </>
  );
}
