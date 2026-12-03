import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { classTree } from "../test/class-snapshot.js";
import type { FillColor } from "../lib/palette.js";
import { BarChartPlayful } from "./playful/BarChartPlayful/BarChartPlayful.js";
import { LineChartPlayful } from "./playful/LineChartPlayful/LineChartPlayful.js";
import { DonutChartPlayful } from "./playful/DonutChartPlayful/DonutChartPlayful.js";
import { SparklinePlayful } from "./playful/SparklinePlayful/SparklinePlayful.js";
import { AudioPlayerPlayful } from "./playful/AudioPlayerPlayful/AudioPlayerPlayful.js";
import { BarChartSoft } from "./soft/BarChartSoft/BarChartSoft.js";
import { LineChartSoft } from "./soft/LineChartSoft/LineChartSoft.js";
import { DonutChartSoft } from "./soft/DonutChartSoft/DonutChartSoft.js";
import { SparklineSoft } from "./soft/SparklineSoft/SparklineSoft.js";
import { AudioPlayerSoft } from "./soft/AudioPlayerSoft/AudioPlayerSoft.js";
import { BarChartSwiss } from "./swiss/BarChartSwiss/BarChartSwiss.js";
import { LineChartSwiss } from "./swiss/LineChartSwiss/LineChartSwiss.js";
import { DonutChartSwiss } from "./swiss/DonutChartSwiss/DonutChartSwiss.js";
import { SparklineSwiss } from "./swiss/SparklineSwiss/SparklineSwiss.js";
import { AudioPlayerSwiss } from "./swiss/AudioPlayerSwiss/AudioPlayerSwiss.js";
import { Shape, type ShapeKind } from "./decoration/Shape/Shape.js";
import { Pattern, type PatternKind } from "./decoration/Pattern/Pattern.js";
import { Ribbon } from "./decoration/Ribbon/Ribbon.js";
import { Stamp } from "./decoration/Stamp/Stamp.js";
import { SkewBar } from "./decoration/SkewBar/SkewBar.js";
import { KineticRule } from "./decoration/KineticRule/KineticRule.js";
import { ShapeMosaic } from "./decoration/ShapeMosaic/ShapeMosaic.js";
import { Composition } from "./decoration/Composition/Composition.js";

// Safety net for the 0.8 charts, audio player and decorations work: every element's class set and every
// SVG geometry attribute must not change while the maths moves to core.
const GEOMETRY_ATTRS = ["d", "x", "y", "width", "height", "cx", "cy", "r", "rx", "x1", "x2", "y1", "y2", "viewBox", "transform"];

const geometryTree = (root: Element): string[] =>
  [root, ...root.querySelectorAll("*")].flatMap((el) => {
    const attrs = GEOMETRY_ATTRS.filter((a) => el.hasAttribute(a)).map((a) => `${a}=${el.getAttribute(a)}`);
    return attrs.length > 0 ? [`${el.tagName.toLowerCase()} ${attrs.join(" ")}`] : [];
  });

beforeEach(() => {
  class FixedObserver {
    constructor(private readonly cb: ResizeObserverCallback) {}
    observe() {
      this.cb([{ contentRect: { width: 480 } } as ResizeObserverEntry], this as unknown as ResizeObserver);
    }
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal("ResizeObserver", FixedObserver);
});
afterEach(() => vi.unstubAllGlobals());

type Case = [string, () => ReactElement];
const run = (title: string, cases: Case[]) =>
  describe(`web ${title} output (characterization)`, () => {
    it.each(cases)("%s", (_name, make) => {
      const { container } = render(make());
      expect({ classes: classTree(container), geometry: geometryTree(container) }).toMatchSnapshot();
    });
  });

const LOOKS = ["Playful", "Soft", "Swiss"] as const;
type Look = (typeof LOOKS)[number];
const lookCases = (name: string, make: (look: Look) => ReactElement): Case[] =>
  LOOKS.map((look): Case => [`${name} ${look}`, () => make(look)]);

const five = [
  { label: "Jan", value: 4 },
  { label: "Feb", value: 9 },
  { label: "Mar", value: -3 },
  { label: "Apr", value: 7 },
  { label: "May", value: 2 },
];
const BAR = { Playful: BarChartPlayful, Soft: BarChartSoft, Swiss: BarChartSwiss };
const LINE = { Playful: LineChartPlayful, Soft: LineChartSoft, Swiss: LineChartSwiss };
const DONUT = { Playful: DonutChartPlayful, Soft: DonutChartSoft, Swiss: DonutChartSwiss };
const SPARK = { Playful: SparklinePlayful, Soft: SparklineSoft, Swiss: SparklineSwiss };
const AUDIO = { Playful: AudioPlayerPlayful, Soft: AudioPlayerSoft, Swiss: AudioPlayerSwiss };

// Playful's chart skins do not take `highlight`; Soft and Swiss do.
const hl = (look: Look, highlight: string) => (look === "Playful" ? {} : { highlight });

// --- BarChart
run("BarChart", [
  ...lookCases("BarChart five points with a negative", (l) => {
    const C = BAR[l];
    return <C title="Sales" data={five} />;
  }),
  ...lookCases("BarChart highlight", (l) => {
    const C = BAR[l];
    return <C title="Sales" data={five} {...hl(l, "Feb")} />;
  }),
  ...lookCases("BarChart showValues", (l) => {
    const C = BAR[l];
    return <C title="Sales" data={five} showValues />;
  }),
  ...lookCases("BarChart empty", (l) => {
    const C = BAR[l];
    return <C title="Sales" data={[]} />;
  }),
  ["BarChart Playful colors", () => <BarChartPlayful title="Sales" data={five} colors={["blue"]} />],
  ["BarChart Soft tone red", () => <BarChartSoft title="Sales" data={five} tone="red" />],
]);

// --- LineChart
const series = [
  { id: "a", label: "A", data: [{ label: "Jan", value: 1 }, { label: "Feb", value: 5 }, { label: "Mar", value: 3 }] },
  { id: "b", label: "B", data: [{ label: "Jan", value: 2 }, { label: "Mar", value: 6 }] },
  { id: "c", label: "C", data: [{ label: "Jan", value: 4 }, { label: "Feb", value: 1 }, { label: "Mar", value: 2 }] },
];
run("LineChart", [
  ...lookCases("LineChart data shorthand", (l) => {
    const C = LINE[l];
    return <C title="Trend" data={five} />;
  }),
  ...lookCases("LineChart three series with a missing point", (l) => {
    const C = LINE[l];
    return <C title="Trend" series={series} />;
  }),
  ...lookCases("LineChart highlight", (l) => {
    const C = LINE[l];
    return <C title="Trend" data={five} {...hl(l, "Apr")} />;
  }),
]);

// --- DonutChart
const four = [
  { label: "A", value: 4 },
  { label: "B", value: 3 },
  { label: "C", value: 2 },
  { label: "D", value: 1 },
];
const eight = Array.from({ length: 8 }, (_, i) => ({ label: `S${i + 1}`, value: i + 1 }));
run("DonutChart", [
  ...lookCases("DonutChart four slices", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={four} />;
  }),
  ...lookCases("DonutChart eight slices grouped", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={eight} />;
  }),
  ...lookCases("DonutChart all zero", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={four.map((d) => ({ ...d, value: 0 }))} />;
  }),
  ...lookCases("DonutChart highlight", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={four} {...hl(l, "B")} />;
  }),
  ...lookCases("DonutChart centre label and caption", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={four} centerLabel="10" centerCaption="total" />;
  }),
  ...lookCases("DonutChart showValues", (l) => {
    const C = DONUT[l];
    return <C title="Share" data={four} showValues />;
  }),
]);

// --- Sparkline
const six = [3, 5, 2, 8, 6, 9].map((value, i) => ({ label: `P${i + 1}`, value }));
run("Sparkline", [
  ...lookCases("Sparkline six points", (l) => {
    const C = SPARK[l];
    return <C title="Trend" data={six} />;
  }),
  ...lookCases("Sparkline flat", (l) => {
    const C = SPARK[l];
    return <C title="Trend" data={six.map((d) => ({ ...d, value: 4 }))} />;
  }),
  ...lookCases("Sparkline one point", (l) => {
    const C = SPARK[l];
    return <C title="Trend" data={[six[0]!]} />;
  }),
  ...lookCases("Sparkline highlight", (l) => {
    const C = SPARK[l];
    return <C title="Trend" data={six} {...hl(l, "P2")} />;
  }),
  ["Sparkline Playful color blue", () => <SparklinePlayful title="Trend" data={six} color="blue" />],
]);

// --- AudioPlayer
run("AudioPlayer", [
  ...lookCases("AudioPlayer default before metadata", (l) => {
    const C = AUDIO[l];
    return <C src="/a.mp3" title="Intro" />;
  }),
  ["AudioPlayer Playful custom renderTime", () => (
    <AudioPlayerPlayful src="/a.mp3" title="Intro" renderTime={({ elapsed, total }) => <b>{`${elapsed} of ${total}`}</b>} />
  )],
  ["AudioPlayer Swiss custom renderTime", () => (
    <AudioPlayerSwiss src="/a.mp3" title="Intro" renderTime={({ elapsed, total }) => <b>{`${elapsed} of ${total}`}</b>} />
  )],
]);

// --- Decorations
const KINDS: ShapeKind[] = ["circle", "quarter", "half", "triangle", "square", "bar"];
const PATTERNS: PatternKind[] = ["hatch-vertical", "hatch-horizontal", "checker", "grid-paper", "halftone", "grain"];
run("decoration", [
  ...KINDS.flatMap((kind): Case[] => [
    [`Shape ${kind} solid`, () => <Shape kind={kind} color="blue" />],
    [`Shape ${kind} outline`, () => <Shape kind={kind} color="blue" fill="outline" />],
    [`Shape ${kind} pattern`, () => <Shape kind={kind} color="blue" fill="pattern" pattern="checker" />],
  ]),
  ["Shape rotate 270", () => <Shape kind="triangle" rotate={270} />],
  ["Shape spin", () => <Shape kind="circle" spin />],
  ...PATTERNS.map((kind): Case => [`Pattern ${kind}`, () => <Pattern kind={kind} color="red" />]),
  ...([-12, -6, 6, 12] as const).map((angle): Case => [`Ribbon angle ${angle}`, () => <Ribbon text="Go" angle={angle} />]),
  ["Stamp", () => <Stamp text="Since 2019" />],
  ["Stamp spin", () => <Stamp text="Since 2019" spin />],
  ["SkewBar plain", () => <SkewBar />],
  ["SkewBar shadow and label", () => <SkewBar shadowColor="ink" label="new" />],
  ["KineticRule", () => <KineticRule color="red" />],
  ["ShapeMosaic three columns", () => (
    <ShapeMosaic
      cols={3}
      tiles={[
        { kind: "circle", color: "red" },
        { kind: "square", color: "blue", rotate: 90, background: "yellow" as FillColor },
        { kind: "triangle", color: "ink" },
      ]}
    />
  )],
  ["Composition 3x2 with spanning cell", () => (
    <Composition
      cols={3}
      rows={2}
      cells={[
        { col: 1, row: 1, node: <Shape kind="circle" /> },
        { col: 2, row: 1, colSpan: 2, node: <Pattern kind="checker" /> },
        { col: 1, row: 2, node: <Shape kind="bar" color="blue" /> },
      ]}
    />
  )],
]);
