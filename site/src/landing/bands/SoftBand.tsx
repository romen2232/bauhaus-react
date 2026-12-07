import { useState } from "react";
import { CalendarDate } from "@internationalized/date";
import { BarChartSoft, BottomNavSoft, CardSoft, DateStripSoft, DonutChartSoft, SwitchSoft } from "bauhaus-react";

const WEEK = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 15 },
  { label: "Thu", value: 26 },
  { label: "Fri", value: 22 },
];
const SOURCES = [
  { label: "Direct", value: 48 },
  { label: "Search", value: 32 },
  { label: "Social", value: 20 },
];

type Section = "home" | "stats" | "plan";
const NAV: { id: Section; label: string; icon: string }[] = [
  { id: "home", label: "Home", icon: "●" },
  { id: "stats", label: "Stats", icon: "■" },
  { id: "plan", label: "Plan", icon: "▲" },
];

/** A product dashboard, built only from Soft components. 20px corners, in its own container. */
export function SoftBand({ large }: { large: boolean }) {
  const [section, setSection] = useState<Section>("home");
  const schedule = (
    <CardSoft header="Schedule" className="md:col-span-2">
      <div className="relative overflow-x-auto">
        <DateStripSoft label="Pick a day" start={new CalendarDate(2026, 11, 16)} days={7} defaultValue={new CalendarDate(2026, 11, 18)} />
      </div>
    </CardSoft>
  );
  const settings = (
    <CardSoft header="Settings">
      <SwitchSoft label="Weekly digest" defaultSelected />
    </CardSoft>
  );
  return (
    <section
      aria-label="Soft"
      data-size={large ? "large" : "normal"}
      className={`mx-4 my-6 rounded-bh-soft bg-bh-sand md:mx-8 ${large ? "p-10 md:p-16" : "p-6 md:p-10"}`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-3">
        {section === "home" && (
          <>
            <CardSoft header="Activity" className="bg-bh-paper text-bh-ink md:col-span-2">
              <BarChartSoft title="Sessions this week" data={WEEK} height={180} />
            </CardSoft>
            <CardSoft header="Sources" className="bg-bh-paper text-bh-ink">
              <DonutChartSoft title="Traffic sources" data={SOURCES} />
            </CardSoft>
            {schedule}
            {settings}
          </>
        )}
        {section === "stats" && (
          <>
            <CardSoft header="Sources" className="bg-bh-paper text-bh-ink">
              <DonutChartSoft title="Traffic sources" data={SOURCES} />
            </CardSoft>
            <CardSoft header="Activity" className="bg-bh-paper text-bh-ink md:col-span-2">
              <BarChartSoft title="Sessions this week" data={WEEK} height={180} />
            </CardSoft>
          </>
        )}
        {section === "plan" && (
          <>
            {schedule}
            {settings}
          </>
        )}
      </div>
      <BottomNavSoft
        label="App sections"
        showLabels
        className="mt-6"
        items={NAV.map(({ id, label, icon }) => ({
          href: `#${id}`,
          label,
          icon,
          current: section === id,
          onClick: (e) => {
            e.preventDefault();
            setSection(id);
          },
        }))}
      />
    </section>
  );
}
