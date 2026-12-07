import type { ReactNode } from "react";
import { BarChartSwiss, BottomNavSwiss, CardSwiss, DateStripSwiss, DonutChartSwiss, SwitchSwiss } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { SHARP_PAD } from "../ScreenFrame";
import { useSections, type Panel } from "./useSections";

/** Product dashboard in Swiss: hairline panels on a 12-column grid, one accent per chart. */
export function DashboardSwiss() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  const { panels, items } = useSections();
  const cards: Record<Panel, ReactNode> = {
    activity: (
      <CardSwiss key="activity" header={activity.header} className="bg-bh-paper-white lg:col-span-8">
        <BarChartSwiss title={activity.title} data={[...DASHBOARD.week]} height={180} highlight={activity.highlight} />
      </CardSwiss>
    ),
    sources: (
      <CardSwiss key="sources" header={sources.header} className="bg-bh-paper-white lg:col-span-4">
        <DonutChartSwiss title={sources.title} data={[...DASHBOARD.traffic]} highlight={sources.highlight} />
      </CardSwiss>
    ),
    schedule: (
      <CardSwiss key="schedule" header={schedule.header} className="lg:col-span-8">
        <div className="relative overflow-x-auto">
          <DateStripSwiss label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
        </div>
      </CardSwiss>
    ),
    settings: (
      <CardSwiss key="settings" header={settings.header} className="lg:col-span-4">
        <SwitchSwiss label={settings.label} defaultSelected />
      </CardSwiss>
    ),
  };
  return (
    <div className={SHARP_PAD}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
        {panels.map((panel) => cards[panel])}
      </div>
      <BottomNavSwiss label={DASHBOARD.navLabel} showLabels className="mt-6" items={items} />
    </div>
  );
}
