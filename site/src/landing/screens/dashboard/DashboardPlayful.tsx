import { BarChartPlayful, BottomNavPlayful, CardPlayful, DateStripPlayful, DonutChartPlayful, SwitchPlayful } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { SHARP_PAD } from "../ScreenFrame";
import { stay } from "../stay";

/** Product dashboard in Playful: hard-shadow cards, primary-colour marks, a sharp tab bar. */
export function DashboardPlayful() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  return (
    <div className={SHARP_PAD}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-3">
        <CardPlayful header={activity.header} className="lg:col-span-2">
          <BarChartPlayful title={activity.title} data={[...DASHBOARD.week]} height={180} highlight={activity.highlight} />
        </CardPlayful>
        <CardPlayful header={sources.header}>
          <DonutChartPlayful title={sources.title} data={[...DASHBOARD.traffic]} />
        </CardPlayful>
        <CardPlayful header={schedule.header} className="lg:col-span-2">
          <div className="relative overflow-x-auto p-1">
            <DateStripPlayful label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
          </div>
        </CardPlayful>
        <CardPlayful header={settings.header}>
          <SwitchPlayful label={settings.label} defaultSelected tone="blue" />
        </CardPlayful>
      </div>
      <BottomNavPlayful label={DASHBOARD.navLabel} showLabels className="mt-6" items={[...DASHBOARD.nav]} onClick={stay} />
    </div>
  );
}
