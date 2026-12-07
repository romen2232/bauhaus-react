import {
  BarChartPlayful,
  BarChartSoft,
  BarChartSwiss,
  BigNumber,
  DonutChartPlayful,
  DonutChartSoft,
  DonutChartSwiss,
  IndexCounter,
  LineChartPlayful,
  LineChartSoft,
  LineChartSwiss,
  ProgressRule,
  SparklinePlayful,
  SparklineSoft,
  SparklineSwiss,
  StatColumns,
  TablePlayful,
  TableSoft,
  TableSwiss,
  Timeline,
} from "bauhaus-react";
import { flag, imports, skins, text } from "./helpers";
import type { DocEntry } from "./types";

// One dataset across looks, so the rows are directly comparable.
const WEEK = [
  { label: "Mon", value: 12 },
  { label: "Tue", value: 18 },
  { label: "Wed", value: 15 },
  { label: "Thu", value: 26 },
  { label: "Fri", value: 22 },
  { label: "Sat", value: 34 },
  { label: "Sun", value: 31 },
];
const SOURCES = [
  { label: "Direct", value: 48 },
  { label: "Search", value: 32 },
  { label: "Social", value: 20 },
];
const GROUPS = [
  { id: "actions", name: "Actions", components: 5, example: "Button" },
  { id: "navigation", name: "Navigation", components: 7, example: "TopBar" },
  { id: "media", name: "Media & cards", components: 7, example: "Card" },
];

const highlight = (v: Record<string, unknown>) => (text(v, "highlight") === "none" ? undefined : text(v, "highlight"));
const DATA_SNIPPET = `const data = [{ label: "Mon", value: 12 }, { label: "Tue", value: 18 }];`;

export const DATA: DocEntry[] = [
  {
    slug: "table",
    title: "Table",
    group: "Data & charts",
    purpose: "Rows and columns with optional sorting. Built on React Aria, so keyboard and screen readers work.",
    principles: ["p2", "p8"],
    looks: skins(
      "Table",
      { playful: TablePlayful, swiss: TableSwiss, soft: TableSoft },
      (C, v) => (
        <C
          aria-label="Component groups"
          columns={[
            { id: "name", label: "Group", isRowHeader: true, allowsSorting: flag(v, "sortable") },
            { id: "components", label: "Components", align: "end", allowsSorting: flag(v, "sortable") },
            { id: "example", label: "Example" },
          ]}
          rows={flag(v, "empty") ? [] : GROUPS}
          getRowId={(row: { id: string }) => row.id}
          emptyState="No groups yet."
        />
      ),
      (n) =>
        `${imports(n)}\n\n<${n}\n  aria-label="Component groups"\n  columns={[{ id: "name", label: "Group", isRowHeader: true, allowsSorting: true }]}\n  rows={groups}\n  getRowId={(row) => row.id}\n/>`,
    ),
    controls: [
      { prop: "sortable", kind: "boolean", initial: true },
      { prop: "empty", kind: "boolean", initial: false },
    ],
    dos: ["Mark one column as the row header.", "Right-align numbers."],
    donts: ["Do not use a table for layout.", "A table has row links or a row action, never both."],
    a11y: ["Sortable headers are buttons; the sort direction is announced.", "Always pass aria-label or aria-labelledby."],
    native: {
      purpose: "Rows and columns with optional sorting. Wide tables scroll sideways.",
      a11y: ["Sortable headers are buttons whose value reads the sort direction; each row reads out as \"Column: value\".", "Always pass aria-label or aria-labelledby. Rows are not virtualised, so keep tables small."],
    },
  },
  {
    slug: "bar-chart",
    title: "BarChart",
    group: "Data & charts",
    purpose: "Compare values across categories. Every chart ships its data as a table for assistive tech.",
    principles: ["p9", "p5"],
    looks: skins(
      "BarChart",
      { playful: BarChartPlayful, swiss: BarChartSwiss, soft: BarChartSoft },
      (C, v) => <C title="Sessions per day" data={WEEK} height={200} showValues={flag(v, "showValues")} highlight={highlight(v)} className="w-full" />,
      (n) => `${imports(n)}\n\n${DATA_SNIPPET}\n<${n} title="Sessions per day" data={data} highlight="Thu" />`,
    ),
    controls: [
      { prop: "showValues", kind: "boolean", initial: false },
      { prop: "highlight", kind: "select", options: ["none", "Thu", "Sat"], initial: "Sat" },
    ],
    dos: ["Highlight the one bar the reader should compare against.", "Keep the value axis starting at zero.", "Playful: highlight prints that bar's value and turns the others paper; tones cycles bar colours by position (red by default)."],
    donts: ["Do not use more than about twelve bars.", "Do not use colour as the only way to tell bars apart."],
    a11y: ["The figure has a caption and a hidden data table with the same values.", "Hovering a category shows a tooltip; marks are not focusable, the table carries the data."],
    native: {
      a11y: ["The chart is one image for screen readers, labelled with its title and every value.", "Tapping a bar shows its value; tapping it again hides it."],
    },
  },
  {
    slug: "line-chart",
    title: "LineChart",
    group: "Data & charts",
    purpose: "Show a trend over an ordered axis, as one series or several.",
    principles: ["p9", "p5"],
    looks: skins(
      "LineChart",
      { playful: LineChartPlayful, swiss: LineChartSwiss, soft: LineChartSoft },
      (C, v) => <C title="Sessions per day" data={WEEK} height={200} showValues={flag(v, "showValues")} highlight={highlight(v)} className="w-full" />,
      (n) => `${imports(n)}\n\n${DATA_SNIPPET}\n<${n} title="Sessions per day" data={data} />\n// or several lines: series={[{ id: "a", label: "A", data }]}`,
    ),
    controls: [
      { prop: "showValues", kind: "boolean", initial: false },
      { prop: "highlight", kind: "select", options: ["none", "Thu", "Sat"], initial: "none" },
    ],
    dos: ["Use for ordered data such as time.", "Playful: tones sets the series colours (red, blue, yellow by default) and highlight prints one point's value."],
    donts: ["Do not connect categories that have no order."],
    a11y: ["Same figure and data table pattern as BarChart.", "Two or more series show a legend (decorative; the data table carries the values). Playful series also differ by dash pattern, so colour is never the only cue."],
    native: {
      a11y: ["One image for screen readers, labelled with its title and every value, as BarChart.", "Two or more series show a legend. Playful series also differ by dash pattern, so colour is never the only cue."],
    },
  },
  {
    slug: "donut-chart",
    title: "DonutChart",
    group: "Data & charts",
    purpose: "Show parts of a whole. Slices beyond the limit are grouped into Other.",
    principles: ["p4", "p5"],
    looks: skins(
      "DonutChart",
      { playful: DonutChartPlayful, swiss: DonutChartSwiss, soft: DonutChartSoft },
      (C, v) => <C title="Traffic sources" data={SOURCES} centerCaption={text(v, "caption")} highlight={highlight(v)} />,
      (n) => `${imports(n)}\n\n<${n} title="Traffic sources" data={[{ label: "Direct", value: 48 }]} centerCaption="visits" />`,
    ),
    controls: [
      { prop: "caption", kind: "text", initial: "visits" },
      { prop: "highlight", kind: "select", options: ["none", "Direct", "Search"], initial: "none" },
    ],
    dos: ["Keep to five slices or fewer."],
    donts: ["Do not compare two donuts by eye; use a bar chart."],
    a11y: ["A legend and a data table list every slice with its value; legend swatches follow each look's shape."],
    native: {
      a11y: ["One image for screen readers, labelled with its title and every slice with its value; legend swatches follow each look's shape."],
    },
  },
  {
    slug: "sparkline",
    title: "Sparkline",
    group: "Data & charts",
    purpose: "A tiny trend line with a dot on the latest point, for stat cards.",
    principles: ["p9", "p2"],
    looks: skins(
      "Sparkline",
      { playful: SparklinePlayful, swiss: SparklineSwiss, soft: SparklineSoft },
      (C, v) => <C title="Visits per day" hideTitle={flag(v, "hideTitle")} data={WEEK} highlight={highlight(v)} className="w-48" />,
      (n) => `${imports(n)}\n\n<${n} title="Visits per day" hideTitle data={data} />`,
    ),
    controls: [
      { prop: "hideTitle", kind: "boolean", initial: true },
      { prop: "highlight", kind: "select", options: ["none", "Thu"], initial: "none" },
    ],
    dos: ["Pair it with a number: the line alone has no scale."],
    donts: ["Do not use it to compare more than one series."],
    a11y: ["The title names the figure even when hidden; a data table carries the values."],
    native: {
      a11y: ["One image for screen readers, labelled with its title and its values, even when the title is hidden."],
    },
  },
  {
    slug: "big-number",
    title: "BigNumber",
    group: "Data & charts",
    purpose: "A numeral as the hero, with an optional label above and a caption below.",
    principles: ["p6", "p9"],
    agnostic: {
      exportNames: ["BigNumber"],
      demo: (v) => <BigNumber value={text(v, "value")} label="Visits" caption="this week" color={text(v, "color") as "red" | "blue" | "ink"} />,
      snippet: `${imports("BigNumber")}\n\n<BigNumber value="2,376" label="Visits" caption="this week" color="red" />`,
    },
    controls: [
      { prop: "value", kind: "text", initial: "2,376" },
      { prop: "color", kind: "select", options: ["ink", "red", "blue"], initial: "ink" },
    ],
    dos: ["Show one number per block."],
    donts: ["Do not show a number without saying what it counts."],
    a11y: ["Plain text: the label and caption give it meaning."],
  },
  {
    slug: "stat-columns",
    title: "StatColumns",
    group: "Data & charts",
    purpose: "A ruled row of stat columns: label, big value, title and sub-list.",
    principles: ["p8", "p6"],
    agnostic: {
      exportNames: ["StatColumns"],
      demo: () => (
        <StatColumns
          className="w-full"
          items={[
            { label: "Looks", value: "3", title: "Skins" },
            { label: "Packages", value: "2", list: ["Web", "React Native"] },
            { label: "Principles", value: "11" },
          ]}
        />
      ),
      snippet: `${imports("StatColumns")}\n\n<StatColumns items={[{ label: "Looks", value: "3", title: "Skins" }]} />`,
    },
    controls: [],
    dos: ["Use two to four columns."],
    donts: ["Do not mix units across columns without labelling them."],
    a11y: ["Columns stack on narrow screens, keeping reading order."],
  },
  {
    slug: "progress-rule",
    title: "ProgressRule",
    group: "Data & charts",
    purpose: "A thin line that shows how far along one thing is.",
    about: [
      "A 2px grey track with a coloured part. The coloured part is the share already done: half filled means half way.",
      "value is a fraction from 0 to 1, not a percentage, and there is no max prop. For a count, divide it yourself: value={done / total}. Values outside the range are clamped.",
      "With a label it is a progressbar with that name, announced as a percentage. Without one it is decoration, hidden from assistive tech: use that only when the same information is already written next to it, as Carousel does with its slide counter.",
      "Use a Stepper when the steps have names and the reader needs to know which one is current. Use a chart to compare several values. ProgressRule shows one amount and draws no number.",
    ],
    principles: ["p9", "p4"],
    agnostic: {
      exportNames: ["ProgressRule", "IndexCounter"],
      demo: (v) => {
        const value = Number(text(v, "value"));
        const color = text(v, "color") as "blue" | "ink" | "red";
        return (
          <div className="flex w-full max-w-sm flex-col gap-8">
            <div className="flex flex-col gap-2">
              <p className="text-sm">Labelled: uploading, {Math.round(value * 100)}%</p>
              <ProgressRule value={value} label="Upload progress" color={color} />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-sm">Decorative: the counter already says it</p>
              <IndexCounter current={3} total={5} />
              <ProgressRule value={3 / 5} color={color} />
            </div>
          </div>
        );
      },
      snippet: `${imports("IndexCounter", "ProgressRule")}

{/* Labelled: a progressbar named "Upload progress", announced as 40% */}
<ProgressRule value={0.4} label="Upload progress" />

{/* Decorative: the counter already says 3 of 5 */}
<IndexCounter current={3} total={5} />
<ProgressRule value={3 / 5} color="ink" />`,
    },
    controls: [
      { prop: "value", kind: "select", options: ["0", "0.25", "0.4", "0.75", "1"], initial: "0.4" },
      { prop: "color", kind: "select", options: ["blue", "ink", "red"], initial: "blue" },
    ],
    dos: ["Give it a label that says what is progressing.", "Fill with blue, ink, navy or red: they reach 3:1 against the grey track."],
    donts: ["Do not use it for indeterminate waiting.", "Do not fill with yellow, pink, sky, orange or paper when the amount matters: they are below 3:1 against the track."],
    a11y: ["With a label: role progressbar with a value from 0 to 100. Without a label: hidden from assistive tech."],
  },
  {
    slug: "index-counter",
    title: "IndexCounter",
    group: "Data & charts",
    purpose: "A zero-padded index like 01 or 01 / 12, announced as \"1 of 12\".",
    principles: ["p6", "p9"],
    agnostic: {
      exportNames: ["IndexCounter"],
      demo: (v) => <IndexCounter current={Number(text(v, "current")) || 1} total={Number(text(v, "total")) || 12} />,
      snippet: `${imports("IndexCounter")}\n\n<IndexCounter current={1} total={12} />`,
    },
    controls: [
      { prop: "current", kind: "text", initial: "1" },
      { prop: "total", kind: "text", initial: "12" },
    ],
    dos: ["Keep it next to the thing it counts."],
    donts: ["Do not use it as the only way to move between items."],
    a11y: ["Announced as \"1 of 12\". Pair it with real navigation."],
  },
  {
    slug: "timeline",
    title: "Timeline",
    group: "Data & charts",
    purpose: "An ordered list of years in large type, each with its content.",
    principles: ["p8", "p6"],
    agnostic: {
      exportNames: ["Timeline"],
      demo: () => (
        <Timeline
          className="w-full"
          items={[
            { year: "1919", content: "Weimar: the school opens." },
            { year: "1925", content: "Dessau: a purpose-built home." },
            { year: "1933", content: "Berlin: closed under pressure." },
          ]}
        />
      ),
      snippet: `${imports("Timeline")}\n\n<Timeline items={[{ year: "1919", content: "Weimar: the school opens." }]} />`,
    },
    controls: [],
    dos: ["Keep entries in chronological order."],
    donts: ["Do not fill every year: leave gaps that mean something."],
    a11y: ["An ordered list: years are read before their content."],
  },
];
