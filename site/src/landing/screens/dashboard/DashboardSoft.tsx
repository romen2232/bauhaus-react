import type { ReactNode } from "react";
import { BarChartSoft, BottomNavSoft, CardSoft, DateStripSoft, DonutChartSoft, SwitchSoft } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { useSections, type Panel } from "./useSections";

/** Product dashboard in Soft: charts and controls on CardSoft's paper body, a pill nav. */
export function DashboardSoft() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  const { panels, items } = useSections();
  const cards: Record<Panel, ReactNode> = {
    activity: (
      <CardSoft key="activity" header={activity.header} className="lg:col-span-2">
        <BarChartSoft title={activity.title} data={[...DASHBOARD.week]} height={180} />
      </CardSoft>
    ),
    sources: (
      <CardSoft key="sources" header={sources.header}>
        <DonutChartSoft title={sources.title} data={[...DASHBOARD.traffic]} />
      </CardSoft>
    ),
    schedule: (
      <CardSoft key="schedule" header={schedule.header} className="lg:col-span-2">
        <div className="relative overflow-x-auto">
          <DateStripSoft label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
        </div>
      </CardSoft>
    ),
    settings: (
      <CardSoft key="settings" header={settings.header}>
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
