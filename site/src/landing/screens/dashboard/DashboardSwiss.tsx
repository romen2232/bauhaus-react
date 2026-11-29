import { BarChartSwiss, BottomNavSwiss, CardSwiss, DateStripSwiss, DonutChartSwiss, SwitchSwiss } from "bauhaus-react";
import { DASHBOARD } from "../content";
import { SHARP_PAD } from "../ScreenFrame";
import { stay } from "../stay";

/** Product dashboard in Swiss: hairline panels on a 12-column grid, one accent per chart. */
export function DashboardSwiss() {
  const { activity, sources, schedule, settings } = DASHBOARD;
  return (
    <div className={SHARP_PAD}>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-12">
        <CardSwiss header={activity.header} className="bg-bh-paper-white lg:col-span-8">
          <BarChartSwiss title={activity.title} data={[...DASHBOARD.week]} height={180} highlight={activity.highlight} />
        </CardSwiss>
        <CardSwiss header={sources.header} className="bg-bh-paper-white lg:col-span-4">
          <DonutChartSwiss title={sources.title} data={[...DASHBOARD.traffic]} highlight={sources.highlight} />
        </CardSwiss>
        <CardSwiss header={schedule.header} className="lg:col-span-8">
          <div className="relative overflow-x-auto">
            <DateStripSwiss label={schedule.label} start={schedule.start} days={schedule.days} defaultValue={schedule.selected} />
          </div>
        </CardSwiss>
        <CardSwiss header={settings.header} className="lg:col-span-4">
          <SwitchSwiss label={settings.label} defaultSelected />
        </CardSwiss>
      </div>
      <BottomNavSwiss label={DASHBOARD.navLabel} showLabels className="mt-6" items={[...DASHBOARD.nav]} onClick={stay} />
    </div>
  );
}
