import type { ReactNode } from "react";
import { BarChartPlayful, BottomNavPlayful, CardPlayful, DateStripPlayful, DonutChartPlayful, SwitchPlayful } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { SHARP_PAD } from "../ScreenFrame";
import { useSections, type Panel } from "./useSections";

/** Product dashboard in Playful: hard-shadow cards, primary-colour marks, a sharp tab bar. */
export function DashboardPlayful() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  const { panels, items } = useSections();
  const cards: Record<Panel, ReactNode> = {
    activity: (
      <CardPlayful key="activity" header={activity.header} className="lg:col-span-2">
        <BarChartPlayful title={activity.title} data={[...DASHBOARD.week]} height={180} highlight={activity.highlight} />
      </CardPlayful>
    ),
    sources: (
      <CardPlayful key="sources" header={sources.header}>
        <DonutChartPlayful title={sources.title} data={[...DASHBOARD.traffic]} />
      </CardPlayful>
    ),
    schedule: (
      <CardPlayful key="schedule" header={schedule.header} className="lg:col-span-2">
        <div className="relative overflow-x-auto p-1">
          <DateStripPlayful label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
        </div>
      </CardPlayful>
    ),
    settings: (
      <CardPlayful key="settings" header={settings.header}>
        <SwitchPlayful label={settings.label} defaultSelected tone="blue" />
      </CardPlayful>
    ),
  };
  return (
    <div className={SHARP_PAD}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
        {panels.map((panel) => cards[panel])}
      </div>
      <BottomNavPlayful label={DASHBOARD.navLabel} showLabels className="mt-6" items={items} />
    </div>
  );
}
