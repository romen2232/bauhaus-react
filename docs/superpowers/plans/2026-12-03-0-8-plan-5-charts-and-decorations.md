# 0.8 Plan 5 — Charts, AudioPlayer and decorations

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port the last 23 components to `bauhaus-react-native`: BarChart, LineChart, DonutChart, Sparkline and AudioPlayer in all three looks (15 skins), plus the 8 decorations Shape, Pattern, Ribbon, Stamp, SkewBar, KineticRule, ShapeMosaic and Composition. Move web AudioPlayer off `react-aria-components` and drop that dependency. After this plan `NOT_YET_PORTED` is empty.

**Architecture:**
- **Chart geometry moves to core.** Each web chart base computes its layout inline today. That math moves, unchanged, into pure core functions (`barLayout`, `lineLayout`, `donutLayout`, `sparklineLayout`) that return plain numbers, strings and the data table. The web base and the native base both render the same layout object: web as DOM `<svg>`, native as `react-native-svg`. `lib/chart.ts`, `lib/chartTypes.ts` and `lib/time.ts` move to core verbatim; web `lib/*` re-exports them.
- **SVG marks are token objects.** A new `SvgMark` type (fill, fill alpha, stroke, stroke width, dash, font, font size) replaces the `fill-*` / `stroke-*` class functions the skins pass today. Web maps it to the same literal classes through `toSvgClassName`. Native maps it to `react-native-svg` props through `toSvgProps`.
- **Chart a11y differs by platform.** Web keeps `<figure>`, `<figcaption>` and the `sr-only` table. Native has no table semantics, so the chart root is one `accessibilityRole="image"` element whose label is a spoken summary built from the same table (`chartSummary`).
- **AudioPlayer is one controlled-or-uncontrolled hook.** Core `useAudioPlayer` holds `playing` and `currentTime` with `useControlledState`. Web feeds it from the `<audio>` element. Native has no audio engine: the app drives it through new props that both platforms accept.
- **Decorations share geometry, not rendering.** Web decorations keep their CSS (snapshot frozen). Their prop types and every number a native redraw needs (shape paths, pattern tiles, grain dots, composition rectangles, motion timings) move to core. Native draws them with `react-native-svg`, plain `View` transforms and Reanimated loops.

**Tech Stack:** As Plans 1–4: RN 0.88.1, Expo SDK 58, Reanimated 4.7.1, `react-stately` 3.52.0 and `react-aria` 3.53.1 (both pinned exactly). Uses `react-native-svg` 15.16.0, already a peer and dev dependency of `packages/react-native`. No new dependencies. Removes `react-aria-components` from `packages/react`.

**Spec:** `docs/superpowers/specs/2026-12-03-react-native-0-8-design.md`
**Previous plans:** Plans 1–4 are done. Their Global Constraints still apply.

## Global Constraints

- Everything in Plans 1–4's Global Constraints, unchanged. Web output is frozen: `vitest run` without `-u` is the gate, and that now covers five characterization snapshots.
- **The behaviour bar is the existing web tests** for these families. They must pass unchanged, with the Plan 4 exception for RAC-generated markup (listed in the commit body):
  - `_base/{ChartFrame,BarChart,LineChart,DonutChart,Sparkline,AudioPlayer}/*.test.tsx`
  - every chart and AudioPlayer skin test
  - `swiss/chartLookRules.test.tsx`
  - every `decoration/*/*.test.tsx`
  - `lib/{chart,chartClasses,palette,time}.test.ts`. Tests that *move* to core (`chart.test.ts`, `time.test.ts`) move verbatim apart from import paths.
- **Public web API is unchanged**, every prop and type as today, with one addition: the five optional AudioPlayer props in Task 8 (`playing`, `currentTime`, `duration`, `onPlayingChange`, `onSeek`).
  - Chart types: `CommonChartProps`, `BarChartProps`, `LineChartProps`, `DonutChartProps`, `SparklineProps`, `ChartDatum`, `ChartSeries`, and each skin's props type.
  - Decoration types: `ShapeKind`, `ShapeRotation`, `ShapeFill`, `PatternKind`, `RibbonAngle`, `MosaicTile`, `ShapeMosaicCols`, `CompositionCell`, `CompositionSize`.
- **Native accepts the same props**, with Plan 4's substitutions (`className` → `style`, `ref` → root `View`) and these per-component ones:
  - Charts: `ref` is the root `View`. `hideTitle` hides the caption `Text` only; the title stays in the accessibility label.
  - AudioPlayer: `src` and `children` are accepted with no effect (no engine, no `<track>`). `ref` is the root `View`, not an audio element.
  - Decorations: size comes from `style` (web: `className`). Every decoration except Stamp fills its parent by default.
- Native extras on every component: `style?`, `testID?`.
- **No NaN reaches a native SVG attribute.** `react-native-svg` crashes or draws garbage on `NaN` where the browser just skips. Every layout function is tested for it (Review Focus 1).
- **Reduce motion:** every native loop (Shape `spin`, Stamp `spin`, KineticRule) reads `useReducedMotion()` and does not start when it is on. Loops are cancelled on unmount.
- Commits use conventional commits with no AI attribution lines.

## Review Focus

1. **Degenerate chart data:** `data=[]`, all zeros, a single point, negative values, `NaN` / `Infinity`, an unknown `highlight`, and LineChart series with no shared labels. Every numeric field of every layout is finite, and native renders without throwing → Tasks 4–7 core tests and one native render test each.
2. **Width before layout:** a native chart renders before `onLayout` fires, and `onLayout` can report `0`. It draws at the 320 fallback, ignores `0`, and redraws at the real width once known, as web `useMeasuredWidth` does → Task 3 test.
3. **AudioPlayer without real metadata:** on native, `duration` undefined, `NaN`, `0` or `Infinity` shows `--:--`, the scrubber max is `0`, and increment / decrement never call `onSeek` with `NaN`. `currentTime > duration` clamps the thumb. Uncontrolled native (no props at all) still toggles and seeks visually → Task 8 test.
4. **Screen reader read-out of a native chart:** the label contains the title even with `hideTitle`, every row of the table in order, and the Donut "Total" footer. Empty data reads `"<title>. No data."` → Task 3 test.
5. **Animation lifecycle:** with reduce motion on, Shape `spin`, Stamp `spin` and KineticRule start no animation. With it off, unmounting cancels the loop (no Reanimated warning, no timer left under fake timers) → Task 9 and Task 10 tests.

---

## File structure (end of plan)

```
packages/core/src/chart/{math,types,summary}.ts          moved lib/chart.ts + chartTypes.ts, plus chartSummary
packages/core/src/chart/svg-mark.ts                      SvgMark type
packages/core/src/chart/{bar,line,donut,sparkline}/{layout,recipe-playful,recipe-soft,recipe-swiss}.ts
packages/core/src/chart/frame-recipe-{playful,soft,swiss}.ts
packages/core/src/time.ts                                moved lib/time.ts
packages/core/src/audio-player/{types,use-audio-player,recipe-playful,recipe-soft,recipe-swiss}.ts
packages/core/src/decoration/{types,shape-paths,pattern-tiles,grain,composition,motion}.ts
packages/react/src/adapter/to-svg-class-name.ts (+ test)
packages/react/src/components/chartAudioDecorationClasses.characterization.test.tsx (+ __snapshots__)
packages/react/src/lib/{chart,chartTypes,time}.ts        re-exports from core
packages/react-native/src/adapter/to-svg-props.ts (+ test)
packages/react-native/src/lib/use-loop.ts                Reanimated loop with reduce-motion + cancel
packages/react-native/src/components/_base/{ChartFrame,BarChart,LineChart,DonutChart,Sparkline,AudioPlayer}/
packages/react-native/src/components/{playful,soft,swiss}/<Family><Look>/     ×15
packages/react-native/src/components/decoration/<Name>/                       ×8
apps/expo-smoke/screens/{ChartsScreen,DecorationsScreen}.tsx
```

---

### Task 1: Characterization snapshots

Written and committed **before** any code for these families changes.

**Files:**
- Create: `packages/react/src/components/chartAudioDecorationClasses.characterization.test.tsx`

**Interfaces:**
- Consumes: `classTree(root: Element)` from `packages/react/src/test/class-snapshot.ts`.

- [ ] **Step 1: Write the test.** Stub `ResizeObserver` to report width 480 so chart geometry is stable. Besides `classTree`, also snapshot every SVG geometry attribute (`d`, `x`, `y`, `width`, `height`, `cx`, `cy`, `r`, `rx`, `x1..y2`) per element, because Tasks 4–7 move the maths. One case per `"<Component> <combination>"` for each look:
  - BarChart: 5 data points with one negative; `highlight` set; `showValues`; `data=[]`. Playful also with `colors={["blue"]}`, Soft with `tone="red"`.
  - LineChart: `data` shorthand; 3 `series` with a missing point; `highlight`.
  - DonutChart: 4 slices; 8 slices (grouping); all-zero data; `highlight`; `centerLabel` + `centerCaption`; `showValues`.
  - Sparkline: 6 points; flat data; 1 point; `highlight`. Playful with `color="blue"`.
  - AudioPlayer: default, before metadata. Playful and Swiss with a custom `renderTime`.
  - Decorations: Shape every `kind` × `fill` (`solid`, `outline`, `pattern`), `rotate={270}`, `spin`; Pattern every `kind`; Ribbon every `angle`; Stamp with and without `spin`; SkewBar with and without `shadowColor` and `label`; KineticRule; ShapeMosaic `cols={3}` with 3 tiles; Composition 3×2 with a spanning cell.
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react test characterization`. Expected: PASS, the new snapshot is written, and the four earlier snapshots are unchanged.
- [ ] **Step 3:** Fix the duplicated `ProjectCard{Playful,Soft,Swiss}` entries in `packages/core/src/manifest.ts` `COMPONENTS` (the second set after `SparklineSwiss`). Add a `manifest.test.ts` case: `new Set(COMPONENTS).size === COMPONENTS.length`. Run `pnpm --filter @bauhaus/core test manifest && pnpm check:parity`. Expected: PASS.
- [ ] **Step 4:** Commit with `test: pin web classes and geometry for charts, audio player and decorations`.

### Task 2: Core chart maths, time and the SVG mark vocabulary

**Files:**
- Create: `packages/core/src/chart/{math,types,svg-mark}.ts`, `packages/core/src/time.ts`
- Move: `packages/react/src/lib/{chart,time}.test.ts` → `packages/core/src/chart/math.test.ts`, `packages/core/src/time.test.ts` (imports only)
- Modify: `packages/react/src/lib/{chart,chartTypes,time}.ts` → re-exports from `@bauhaus/core`
- Create: `packages/react/src/adapter/to-svg-class-name.ts` (+ test), `packages/react-native/src/adapter/to-svg-props.ts` (+ test)
- Modify: `packages/react/src/adapter/class-map.ts` (literal rows only), `packages/core/src/index.ts`

**Interfaces:**
- Produces:

  ```ts
  // core/chart/math.ts — moved unchanged from web lib/chart.ts
  linearScale, niceTicks, formatNumber, bandLayout, estimateTextWidth, labelStride,
  linePath, polarPoint, arcPath, pieAngles, groupSlices
  // core/chart/types.ts — moved: ChartDatum, ChartSeries; plus
  export type ChartTable = { headers: string[]; rows: string[][]; footer?: string[] };
  export type CommonChartOwnProps = { title: string; hideTitle?: boolean; height?: number; showValues?: boolean; formatValue?: (n: number) => string };
  // core/time.ts — moved: formatTime(seconds: number): string

  // core/chart/svg-mark.ts
  export type SvgMark = {
    fill?: ColorToken | "none" | "current";
    fillAlpha?: 10 | 65 | 80;
    stroke?: ColorToken;
    strokeWidth?: 1 | 2 | 3 | 7;
    dash?: "6 4" | "1 4";
    font?: FontToken;
    fontSize?: 10 | 11 | 12;
  };

  // web
  export function toSvgClassName(mark: SvgMark): string;
  // native
  export function toSvgProps(mark: SvgMark): { fill?: string; fillOpacity?: number; stroke?: string; strokeWidth?: number; strokeDasharray?: string; fontFamily?: string; fontSize?: number };
  ```

- [ ] **Step 1: Write the failing tests:**
  - `to-svg-class-name.test.ts`:
    - `{ fill: "ink" }` → `fill-bh-ink`; `{ fill: "accent" }` → `fill-bh-accent`.
    - `{ fill: "charcoal", fillAlpha: 80 }` → `fill-bh-charcoal/80`.
    - `{ stroke: "ink", strokeWidth: 7 }` → `stroke-bh-ink stroke-[7px]`; `strokeWidth: 3` → `stroke-[3px]`; `strokeWidth: 1` and `2` → `stroke-1` / `stroke-2` (today's literals).
    - `{ dash: "6 4" }` → `[stroke-dasharray:6_4]`.
    - `{ font: "grotesk", fontSize: 11 }` → the exact tick classes `CHART_CLASSES.swiss.tick` uses today.
    - The "no `${` in class-map.ts" check still passes.
  - `to-svg-props.test.ts`: `fill: "accent"` → `hexOf("accent")`; `fillAlpha: 65` → `fillOpacity: 0.65`; `dash: "1 4"` → `strokeDasharray: "1 4"`; `fill: "none"` → `"none"`; `fill: "current"` → `"currentColor"`; `font` → `familyOf(font)`.
- [ ] **Step 2:** Run `pnpm --filter @bauhaus/core test && pnpm --filter bauhaus-react test adapter && pnpm --filter bauhaus-react-native test adapter`. Expected: FAIL on the new cases.
- [ ] **Step 3: Implement.** Move the files with `git mv` so history follows. Add class-map literal rows only for the marks that Tasks 4–8 need, read off `lib/chartClasses.ts` and `lib/palette.ts` (`SVG_FILL_CLASSES`, `SVG_STROKE_CLASSES`, `SOFT_TONE_SVG_FILL`, `SOFT_DONUT_TINTS`).
- [ ] **Step 4:** Run every test in all four packages, then `pnpm lint:boundaries`. Expected: PASS, all five snapshots unchanged.
- [ ] **Step 5:** Commit with `feat(core): move chart maths and time to core and add SVG mark tokens`.

### Task 3: ChartFrame and chart frame recipes

**Files:**
- Create: `packages/core/src/chart/{summary,frame-recipe-playful,frame-recipe-soft,frame-recipe-swiss}.ts` (+ tests)
- Modify: `packages/react/src/components/_base/ChartFrame/ChartFrame.tsx` (consumes `ChartTable` from core; `classes` now built by skins from the frame recipe)
- Create: `packages/react-native/src/components/_base/ChartFrame/{ChartFrame,useLayoutWidth,index}.tsx` (+ test)

**Interfaces:**
- Produces:

  ```ts
  // core
  export type ChartTooltip = { x: number; y: number; text: string } | null;
  export function chartSummary(title: string, table: ChartTable): string;
  // "<title>. <h1> <r[0]>: <h2> <r[1]>, …; …. <footer joined>."  ;  rows.length === 0 → "<title>. No data."
  export type ChartFrameSlots = "root" | "caption" | "plot" | "tooltip" | "legend";
  export type ChartMarks = { tick: SvgMark; category: SvgMark; baseline: SvgMark; grid?: SvgMark; valueLabel: SvgMark; centre: SvgMark; centreCaption: SvgMark };
  export const chartFramePlayfulRecipe: Recipe<ChartFrameSlots>;   // + Soft, Swiss
  export const chartMarksPlayful: ChartMarks;                       // + Soft, Swiss (Playful has no grid)

  // native
  export function useLayoutWidth(fallback = 320): { width: number; onLayout(e: LayoutChangeEvent): void };
  // ignores non-finite and <= 0, rounds, like web useMeasuredWidth
  ChartFrame({ title, hideTitle, height, table, tooltip, styles, after, style, testID, ref, children: (width) => ReactNode })
  // root View accessible, accessibilityRole="image", accessibilityLabel={chartSummary(title, table)};
  // caption Text (not rendered when hideTitle); plot View with <Svg width height viewBox> hidden from a11y;
  // tooltip View absolutely positioned at (x, y) translated -50% / -100% by its own onLayout size; `after` wrapped in HIDDEN
  ```

- Web-only literals that stay appended in web skins: `sr-only` on the table and the hidden caption, `block` on the svg, `pointer-events-none` on the tooltip.

- [ ] Core tests:
  - **Review Focus 4:** summary for a 2-row table with a footer is exactly `"Sales. Month Jan: Value 3; Month Feb: Value 5. Total 8."` (pin the exact format in the test and use it everywhere). `rows=[]` → `"Sales. No data."`.
  - Each look's tick / category / valueLabel marks match the classes in `CHART_CLASSES` (cross-check `toSvgClassName(mark)` against the web literal in a web test, not in core).
- [ ] Web: ChartFrame test file unchanged and passing.
- [ ] Native tests:
  - `getByRole("image", { name: chartSummary(...) })`.
  - **Review Focus 4:** `hideTitle` → no caption `Text`, label still starts with the title.
  - **Review Focus 2:** first render calls `children(320)`; `onLayout` width `0` → still 320; width `480.4` → `children(480)`.
  - A non-null `tooltip` renders its text and is hidden from accessibility.
- [ ] Commit with `feat(native): add chart frame with spoken summary; build chart frames from recipes`.

---

**Chart family tasks (4–7) follow Plan 2's family steps** (core types, layout and recipes → web skins on `toClassName` / `toSvgClassName` → native base and three skins → `PORTED` + `manifest.test.ts` family list → commit). On top of those steps:

- **Layout extraction:** move the base's geometry code into `core/chart/<family>/layout.ts` as one pure function. Constants (`TOP`, `BOTTOM`, `RIGHT`, `TICK_SIZE`, `POINT_RADIUS`, `INNER_RATIO`, …) move with it. The web base becomes "measure → layout → render", and Task 1's geometry snapshot must not change.
- **Mark functions become recipe functions:** each look's `(index, isHighlighted, …) => string` becomes a core function returning `SvgMark` with the same signature. Web skins pass `(…) => toSvgClassName(markFn(…))`.
- **Native rendering:** the same layout object rendered with `react-native-svg` (`Rect`, `Line`, `Path`, `Circle`, `Text`, `G`). SVG `Text` uses `textAnchor` and `alignmentBaseline="middle"` where web uses `dominantBaseline="middle"`.
- **Native tooltip:** hit areas are transparent `Rect`s with `onPress`. Pressing one shows its tooltip, pressing it again or another area moves or hides it. Native has no hover (Plan 1 rule).
- **Swiss look rule in core:** add each family's Swiss marks to a core test asserting the Plan 4 `chartLookRules` contract on tokens: only `ink`, `charcoal`, `mutedText`, `rule`, `paperWhite`, `accent`; `strokeWidth` ≤ 1; at most one `accent` mark per rendered layout. The web `chartLookRules.test.tsx` stays unchanged.

### Task 4: BarChart

**Interfaces:**
- Produces (core):

  ```ts
  export type BarChartOwnProps = CommonChartOwnProps & { data: ChartDatum[]; highlight?: string };
  export type Segment = { x1: number; y1: number; x2: number; y2: number };
  export type ChartLabel = { x: number; y: number; text: string; anchor: "start" | "middle" | "end"; middle?: true };
  export type HitArea = { index: number; x: number; y: number; width: number; height: number; tooltip: { x: number; y: number; text: string } };
  export type BarLayout = {
    ticks: ChartLabel[]; grid: Segment[]; baseline: Segment;
    bars: { index: number; x: number; y: number; width: number; height: number; isHighlighted: boolean }[];
    categories: ChartLabel[]; valueLabels: ChartLabel[]; hits: HitArea[]; table: ChartTable;
  };
  export function barLayout(p: { data: ChartDatum[]; width: number; height: number; highlight?: string; showValues?: boolean; formatValue?: (n: number) => string }): BarLayout;
  export function barMarkPlayful(colors?: FillColor[]): (i: number, isHighlighted: boolean) => SvgMark;   // default ["red","blue","yellow"], [] → default
  export function barMarkSoft(tone?: SoftTone): (i: number, isHighlighted: boolean) => SvgMark;
  export function barMarkSwiss(): (i: number, isHighlighted: boolean) => SvgMark;
  export const BAR_LOOK = { playful: { gridlines: false, barRadius: 0 }, soft: { gridlines: false, barRadius: 6 }, swiss: { gridlines: true, barRadius: 0 } };
  ```

- [ ] Core tests: **Review Focus 1** for `barLayout` (`[]`, all zero, one negative, `NaN` value prints `"—"` in the table and draws a 0 bar), with a helper `assertFinite(layout)` that walks every number. `barMarkPlayful([])` cycles the default.
- [ ] Native tests: `BarChartSwiss` with 3 points renders 3 `Rect`s carrying `fill = hexOf("ink")` and one `hexOf("accent")` when highlighted; pressing a hit area shows `"Feb: 5"`; Soft bars have `rx=6`; `data=[]` renders.
- [ ] Commit with `feat(native): add BarChart; move bar chart layout to core`.

### Task 5: LineChart

**Interfaces:**
- Produces (core):
  - `LineChartOwnProps = CommonChartOwnProps & ({ data: ChartDatum[]; series?: never } | { series: ChartSeries[]; data?: never }) & { highlight?: string }`.
  - `lineLayout(p: { series: ChartSeries[]; width; height; highlight?; showValues?; formatValue? }): LineLayout` with `ticks`, `grid`, `baseline`, `lines: { seriesIndex: number; d: string }[]`, `points: { seriesIndex: number; cx: number; cy: number; isHighlighted: boolean }[]`, `categories`, `valueLabels`, `hits`, `table`. It applies `MAX_SERIES = 3` and the `data` → `{ id: "data", label: "Value" }` wrap.
  - Marks per look: `line(si): SvgMark`, `casing: SvgMark | null`, `point(si, isHighlighted): SvgMark`. Playful takes `colors?`, Soft `tone?`.
- [ ] Core tests: **Review Focus 1** for 2 series with disjoint labels, a single point (no `d` with `NaN`), all-equal values; the 4th series is dropped; highlight marks only the first series' point.
- [ ] Native tests: 3 series → 3 `Path`s with `strokeDasharray` `undefined`, `"6 4"`, `"1 4"` on Soft; Playful draws casing `Path`s under the lines; pressing a hit area shows all series' values.
- [ ] Commit with `feat(native): add LineChart; move line chart layout to core`.

### Task 6: DonutChart

**Interfaces:**
- Produces (core):
  - `DonutChartOwnProps = CommonChartOwnProps & { data: ChartDatum[]; highlight?: string; centerLabel?: string; centerCaption?: string }`.
  - `donutLayout(p: { data; width; height; maxSlices; highlight?; showValues?; formatValue?; centerLabel?; centerCaption? }): DonutLayout` with `track: string | null`, `slices: { index: number; d: string; isHighlighted: boolean; tooltip }[]`, `highlightIndex: number`, `centre: ChartLabel`, `centreCaption: ChartLabel | null`, `legend: { label: string; value?: string }[]`, `table` (with the `Total` footer).
  - Marks per look: `slice(i, isHighlighted, highlightIndex): SvgMark`, `swatch` (same signature, defaults to `slice`), `track: SvgMark`. `DONUT_MAX_SLICES = { playful: 6, soft: 6, swiss: 3 }`.
- Native legend: a wrapping row of `View`s, each with a 10×10 `Svg` swatch and a label `Text`, all inside `HIDDEN`.
- [ ] Core tests: **Review Focus 1**: total 0 → `track` set and no slices; one slice → full ring split in two arcs (no `NaN`); negatives and `NaN` → 0; 8 slices with `maxSlices` 6 → 6 with `"Other"`. Swiss marks: at most one `accent` for any `highlightIndex`, and the accent swatch is the outlined paper one.
- [ ] Native tests: 4 slices → 4 `Path`s; centre text shows the formatted total; `centerLabel` overrides it; the legend is hidden from accessibility; the summary ends with the total.
- [ ] Commit with `feat(native): add DonutChart; move donut layout to core`.

### Task 7: Sparkline

**Interfaces:**
- Produces (core):
  - `SparklineOwnProps = Pick<CommonChartOwnProps, "title" | "hideTitle" | "height" | "formatValue"> & { data: ChartDatum[]; highlight?: string }` (height default 32).
  - `sparklineLayout(p: { data; width; height; highlight? }): { d: string | null; dot: { cx: number; cy: number } | null; table: ChartTable }`.
  - Marks per look: `line: SvgMark`, `casing: SvgMark | null`, `dot(isHighlighted): SvgMark`. Playful takes `color?: FillColor` (default `"red"`), Soft `tone?`.
- [ ] Core tests: **Review Focus 1**: `[]` → `d: null, dot: null`; one point → `d: null`, dot centred; flat data on the vertical middle; unknown `highlight` → dot on the last point.
- [ ] Native tests: renders one `Path` and one `Circle`; no hit areas; default height 32.
- [ ] **End of task:** delete what remains unused in `lib/chartClasses.ts` (keep only web-only literals); `lib/chartClasses.test.ts` and `lib/palette.test.ts` pass unchanged or have only deleted cases for deleted exports, listed in the commit body.
- [ ] Commit with `feat(native): add Sparkline; move sparkline layout to core`.

### Task 8: AudioPlayer

**Files:**
- Create: `packages/core/src/audio-player/{types,use-audio-player,recipe-playful,recipe-soft,recipe-swiss}.ts` (+ tests)
- Modify: `packages/react/src/components/_base/AudioPlayer/AudioPlayerBase.tsx`, the three web skins, `packages/react/package.json` (remove `react-aria-components`)
- Create: `packages/react-native/src/components/_base/AudioPlayer/{AudioPlayerBase,Scrubber,index}.tsx`, three native skins (+ tests)

**Interfaces:**
- Produces (core):

  ```ts
  export type AudioPlayerOwnProps = {
    src: string; title: string; children?: ReactNode;
    renderTime?: (t: { elapsed: string; total: string }) => ReactNode;
    playing?: boolean;                       // new in 0.8: controlled play state
    currentTime?: number;                    // new: controlled position, seconds
    duration?: number;                       // new: seconds
    onPlayingChange?: (playing: boolean) => void;   // new
    onSeek?: (seconds: number) => void;             // new
  };
  export function useAudioPlayer(p: Omit<AudioPlayerOwnProps, "src" | "children" | "renderTime">): {
    playing: boolean; value: number; max: number;          // max = 0 unless duration finite and > 0; value clamped to 0..max
    elapsed: string; total: string;                          // formatTime
    playLabel: string;                                       // "Play <title>" / "Pause <title>"
    toggle(): void; seek(seconds: number): void;             // seek ignores non-finite input
  };
  export const AUDIO_GLYPH = { play: "▶", pause: "❚❚" };
  export const SEEK_LABEL = "Seek";
  export const NATIVE_SEEK_STEP = 5;                         // seconds per accessibility increment
  export const audioPlayerPlayfulRecipe: Recipe<"root" | "play" | "scrubber" | "track" | "trackLine" | "thumb" | "time">;   // + Soft (+ "bigTime"), Swiss
  ```

- `useAudioPlayer` holds `playing` and `currentTime` in `useControlledState`, so it works controlled and uncontrolled.
- `trackLine` is a native-only slot (ToDo rule 2): web draws that line with `before:` literals that stay appended.
- Web:
  - The `<audio>` element stays the source of truth. The base passes the element's `playing`, `currentTime` and `duration` into `useAudioPlayer` as controlled values. The new value props are therefore ignored on web, and the new callbacks fire: `onPlayingChange(next)` on a toggle press, `onSeek(s)` on scrub.
  - RAC `Slider` → `useSliderState` (react-stately) + `useSlider` / `useSliderThumb` (react-aria) with a visually hidden `<input>`, `aria-label="Seek"`, `minValue=0`, `step=1`. Set `data-dragging`, `data-focus-visible`, `data-hovered` on the same elements RAC did, so the skin literals still select them.
  - `motion-safe:*` and focus literals stay appended.
- Native:
  - The play control is a `Pressable` with `accessibilityRole="button"`, `accessibilityLabel={playLabel}`, glyph `Text` hidden.
  - `Scrubber` is a `View` with `accessibilityRole="adjustable"`, `accessibilityLabel="Seek"`, `accessibilityValue={{ min: 0, max, now: value, text: "<elapsed> of <total>" }}`, and `increment` / `decrement` actions of `NATIVE_SEEK_STEP`, clamped to `0..max`. Touch uses the responder system (`onStartShouldSetResponder`, `onResponderGrant/Move` → `locationX / trackWidth × max`); no gesture-handler.
  - Time is a `Text` with `renderTime({ elapsed, total })` or `"elapsed / total"`; Soft renders its big numeral layout.
- [ ] Core tests:
  - Uncontrolled: `toggle()` flips `playing` and calls `onPlayingChange(true)`.
  - Controlled `playing: false`: `toggle()` calls `onPlayingChange(true)` and `playing` stays false.
  - **Review Focus 3:** `duration` `undefined`, `NaN`, `0`, `Infinity` → `max === 0`, `total === "--:--"`; `seek(NaN)` does not call `onSeek`; `currentTime: 90, duration: 60` → `value === 60`.
- [ ] Web: `AudioPlayerBase.test.tsx` and the three skin tests pass unchanged. Add one test: toggling calls `onPlayingChange(true)`; arrow-right on the slider calls `onSeek(1)`.
- [ ] Native tests:
  - `getByRole("button", { name: "Play Intro" })`; pressing it → `"Pause Intro"` (uncontrolled) and `onPlayingChange(true)`.
  - `getByRole("adjustable", { name: "Seek" })` with `duration: 60, currentTime: 10`: `increment` → `onSeek(15)`; at 58, `increment` → `onSeek(60)`.
  - **Review Focus 3:** no `duration` → time shows `"0:00 / --:--"`, and `increment` does not call `onSeek`.
  - A responder move at half the track width with `duration: 60` → `onSeek(30)`.
- [ ] **End of task:** `grep -rn "react-aria-components" packages/react/src packages/react/package.json` returns nothing. `pnpm install` updates the lockfile; `pnpm --filter bauhaus-react smoke` passes.
- [ ] Commit with `feat(native): add AudioPlayer as UI-only; move web audio player to react-aria hooks and drop react-aria-components`. The body lists the five new props.

---

**Decoration tasks (9–10):** web decorations are not re-rendered; only their types and constants move to core and the web files import them (snapshot unchanged). Native exports them from a new `// Decorations` section in `src/index.ts`, and each gets `HIDDEN` on its root, except Stamp.

### Task 9: Decoration core, Shape, Pattern and ShapeMosaic

**Files:**
- Create: `packages/core/src/decoration/{types,shape-paths,pattern-tiles,grain,motion}.ts` (+ tests)
- Create: `packages/react-native/src/lib/use-loop.ts` (+ test)
- Create: `packages/react-native/src/components/decoration/{Shape,Pattern,ShapeMosaic}/` (+ tests)
- Modify: `packages/react/src/components/decoration/{Shape,Pattern,ShapeMosaic}/*.tsx` (types and constants from core)

**Interfaces:**
- Produces (core):

  ```ts
  // types.ts — moved unchanged: ShapeKind, ShapeRotation, ShapeFill, PatternKind, RibbonAngle, MosaicTile,
  // ShapeMosaicCols, CompositionCell, CompositionSize, and each decoration's own props minus DOM props
  export const SHAPE_PATHS: Record<ShapeKind, string>;   // viewBox 0 0 100 100; today's OUTLINES geometry as path data
  // circle "M0 50 A50 50 0 1 1 100 50 A50 50 0 1 1 0 50 Z", bar = rounded rect y 37.5 h 25 r 12.5 as a path
  export const ROTATE_DEG: Record<ShapeRotation, number>;          // 270 → -90, as web
  export type PatternTile = { size: number; draw: { kind: "rect" | "circle"; x: number; y: number; w?: number; h?: number; r?: number }[] };
  export const PATTERN_TILES: Record<Exclude<PatternKind, "grain">, PatternTile>;
  // hatch-vertical {12; rect 0,0 2×12}, hatch-horizontal {12; rect 0,0 12×2}, checker {24; two 12×12 rects},
  // grid-paper {24; rect 0,0 24×1 + rect 0,0 1×24}, halftone {10; circle 5,5 r1.5}
  export function grainDots(seed: number, tile: number, count: number): { x: number; y: number; size: number; opacity: number }[];
  // deterministic (mulberry32); GRAIN = { seed: 7, tile: 64, count: 180 }
  export const DECORATION_MOTION: { spin: { durationMs: number }; slide: { durationMs: number }; grow: { durationMs: number; fromScaleX: number } };
  // read from `animate` in @bauhaus/tokens (spin 8000, slide 6000, grow 6000 from 0.4); a test pins them to the token strings

  // native
  export function useLoop(run: boolean, durationMs: number): SharedValue<number>;   // 0→1 repeating; not started when !run or reduced motion; cancelAnimation on unmount
  ```

- Native Shape: an `Svg viewBox="0 0 100 100"` filling its parent (`width: "100%", height: "100%"`), rotated by `ROTATE_DEG` through the wrapper `View`'s `transform`. `solid` → `Path` filled `HEX[color]`; `outline` → `Path` with `fill="none"`, `stroke=HEX[color]`, `strokeWidth={2}`, `vectorEffect="non-scaling-stroke"`; `pattern` → the `Path` as a `ClipPath` around a native `Pattern`. `spin` rotates an `Animated.View` from `useLoop(spin, spin.durationMs)`.
- Native Pattern: `Svg` filling its parent with an SVG `<Pattern>` def from `PATTERN_TILES` and a full `Rect` using it; `grain` draws `grainDots` as `Rect`s in a 64 px tile. Def ids come from `useId()` so several instances never collide. Colour: `HEX[color]`.
- Native ShapeMosaic: a wrapping row of square `View`s (`width: 100 / cols + "%"`, `aspectRatio: 1`, `overflow: "hidden"`, `backgroundColor: HEX[background ?? "paper"]`), each with a native `Shape`.
- [ ] Core tests: every `SHAPE_PATHS` value parses to only finite numbers; `ROTATE_DEG[270] === -90`; `grainDots(7, 64, 180)` is identical across two calls and all points lie in `0..64`; `DECORATION_MOTION` matches `animate` in tokens.
- [ ] Native tests:
  - Shape `kind="triangle" color="blue"` → one `Path` with `d === SHAPE_PATHS.triangle` and `fill === HEX.blue`, root hidden from a11y.
  - `fill="outline"` → `fill="none"` and `stroke === HEX.blue`.
  - **Review Focus 5:** `spin` with `useReducedMotion` → `true`: `withRepeat` is not called. With `false`: it is called, and unmount calls `cancelAnimation`.
  - Pattern: two instances render different def ids; each non-grain kind renders a `Pattern` def with the tile size.
  - ShapeMosaic `cols={3}` with 4 tiles → 4 cells at `33.333…%` width.
- [ ] Commit with `feat(native): add Shape, Pattern and ShapeMosaic with react-native-svg`.

### Task 10: Ribbon, Stamp, SkewBar, KineticRule and Composition

**Files:**
- Create: `packages/core/src/decoration/composition.ts` (+ test); add the constants below to `decoration/types.ts`
- Create: `packages/react-native/src/components/decoration/{Ribbon,Stamp,SkewBar,KineticRule,Composition}/` (+ tests)
- Modify: the matching web files (types and constants from core)

**Interfaces:**
- Produces (core):

  ```ts
  export const RIBBON_REPEAT = 8;
  export function ribbonText(text: string): string;                  // text repeated RIBBON_REPEAT times, joined by " — " (as web)
  export const RIBBON_DEG: Record<RibbonAngle, number>;               // -12 → -12, etc.
  export const STAMP_PATH = "M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0";
  export function stampText(text: string): string;                    // text + " · "
  export const STAMP_SIZE = 128;                                      // web size-32
  export const SKEW_DEG = -12; export const SKEW_SHADOW_OFFSET = 8;   // web -skew-x-12, translate-2
  export function compositionRect(cell: CompositionCell, cols: CompositionSize, rows: CompositionSize): { left: string; top: string; width: string; height: string };
  // percentages; spans that overflow the grid are clipped to it
  ```

- Native:
  - **Ribbon:** a `View` with `overflow: "hidden"` filling its parent; inner `View` at 200 % width, centred, `transform: [{ rotate: "<deg>deg" }]`, `backgroundColor: HEX[color]`, one `Text` of `ribbonText(text)` in `TEXT_ON[color]`, display font, uppercase, `numberOfLines={1}`.
  - **Stamp:** a 128×128 round `View` with a 2 px border in the text colour, `accessible`, `accessibilityRole="image"`, `accessibilityLabel={text}`. Inside, a hidden `Svg viewBox="0 0 100 100"` with `Defs > Path id` (from `useId()`), and `Text > TextPath href` carrying `stampText(text)`, fontSize 10, letterSpacing 2. `spin` rotates the `Svg` wrapper with `useLoop`.
  - **SkewBar:** a `View` with `transform: [{ skewX: "-12deg" }]` and `FILL` colours; label `Text` counter-skewed with `skewX: "12deg"`, lowercase display font; `shadowColor` adds an absolutely positioned duplicate offset by 8 px behind it.
  - **KineticRule:** a 12 px tall full-width `View`. The 2 px rule scales on X from `fromScaleX` to 1 with `transformOrigin: "left"`; the 12 px dot moves `left` 0 % → 100 % (translated −50 %). Both use `useLoop`. Under reduce motion: the rule is full width and the dot rests at the start, as web shows with no animation.
  - **Composition:** a relative `View` filling its parent; each cell an absolutely positioned `View` placed by `compositionRect`, holding `node`.
- [ ] Core tests: `ribbonText("Go")` has 8 `"Go"`s; `compositionRect({ col: 2, row: 1, colSpan: 2, node }, 3, 2)` → `{ left: "33.333…%", top: "0%", width: "66.666…%", height: "50%" }`; a span past the last column is clipped to `100%` total.
- [ ] Native tests:
  - Ribbon renders the repeated text and is hidden from a11y.
  - Stamp: `getByRole("image", { name: "Since 2019" })`; two Stamps have different path ids; **Review Focus 5** for `spin` as in Task 9.
  - SkewBar with `shadowColor` renders two bars; without, one.
  - KineticRule: **Review Focus 5**: reduced motion starts no loop; unmount cancels both.
  - Composition with 3 cells renders them in order at their rectangles.
- [ ] **End of task:** `pnpm check:parity` reports `NOT_YET_PORTED` empty. Update `manifest.test.ts` so the expected `PORTED` list covers every chart, AudioPlayer and decoration name.
- [ ] Commit with `feat(native): add Ribbon, Stamp, SkewBar, KineticRule and Composition`.

### Task 11: Fixture screens, docs, checks and simulator pass

**Files:**
- Modify: `apps/expo-smoke/App.tsx` (register `Charts` and `Decorations` in `SCREENS`)
- Create: `apps/expo-smoke/screens/{ChartsScreen,DecorationsScreen}.tsx`
  - Charts: every chart skin in every look, including a negative BarChart, a 3-series LineChart, a grouped DonutChart and an empty chart of each family; one AudioPlayer per look, uncontrolled, plus one driven by a fake 60 s timer in the screen to show the controlled props.
  - Decorations: every Shape kind × fill, one spinning; every Pattern kind; each Ribbon angle; Stamp spinning; SkewBar with shadow; KineticRule; a 3-column ShapeMosaic; a Composition of Shapes and Patterns.
- Modify: the native section of `README.md`:
  - Charts are read as one summary by screen readers; tooltips appear on tap.
  - AudioPlayer is UI only: drive it with `playing`, `currentTime`, `duration`, `onPlayingChange`, `onSeek` from the app's audio library (an `expo-audio` example in the docs, not as a dependency).
  - Decorations size from `style` and fill their parent; Stamp is 128 px.
  - Grain is a fixed dot field, not SVG turbulence.

- [ ] **Step 1:** Run the CI list from `.github/workflows/ci.yml` locally: `pnpm install --frozen-lockfile`, `pnpm -r typecheck`, `pnpm -r test`, `pnpm vitest run`, `pnpm lint:boundaries`, `pnpm check:parity`, `pnpm lint:pins`, `pnpm --filter bauhaus-react smoke`, `pnpm --filter bauhaus-react-native build`, `pnpm lint:dist packages/react/dist packages/react-native/dist`, `pnpm --filter expo-smoke exec expo export --platform android --platform ios`. Expected: all pass, and `check:parity` reports nothing left to port.
- [ ] **Step 2:** Run `grep -r "@bauhaus/" apps/expo-smoke/dist`. Expected: no matches.
- [ ] **Step 3:** Manual pass on one iOS simulator and one Android emulator, per look:
  - Each chart draws at the right width after rotation, the tooltip on tap, and the VoiceOver / TalkBack summary.
  - AudioPlayer play/pause label, scrubber drag, and swipe-up / swipe-down seek with a screen reader.
  - Shape and Stamp spin, KineticRule, with reduce motion on and off.
  - Pattern grain and halftone density on a high-DPI screen; Stamp text-on-path on Android.

  Record the results in the commit body, or mark them PENDING as Plans 3–4 did.
- [ ] **Step 4:** Commit with `test(native): cover charts, audio player and decorations in the Expo fixture`.

---

## Calls made in this plan (author to check)

1. **Chart layouts move to core as pure functions** shared by both renderers. This is the one place where reuse clearly wins: the maths is the hard part, it is already DOM-free, and Task 1's geometry snapshot guards the move.
2. **A native chart is one image with a spoken summary**, not a navigable table. React Native has no table semantics, and reading the data row by row in one label is what VoiceOver users get from most native chart libraries.
3. **Native chart tooltips appear on tap**, because there is no hover. They are hidden from accessibility because the summary already speaks every value.
4. **AudioPlayer gains five optional props on both platforms** (`playing`, `currentTime`, `duration`, `onPlayingChange`, `onSeek`), as the spec requires. On web the `<audio>` element stays the source of truth: the value props are ignored and the callbacks fire. Making web fully controlled was rejected as a behaviour change with no current user.
5. **The native scrubber uses the responder system**, not `react-native-gesture-handler`, and steps 5 s per accessibility increment. One-second steps make a screen-reader seek through a song unusable; web keeps `step=1` for its arrow keys.
6. **Grain becomes a fixed, seeded dot field** on native. `react-native-svg` 15 does not implement `feTurbulence`. The look is close at decoration sizes, and it is deterministic, so snapshots stay stable.
7. **Web decorations keep their CSS.** Only types and constants move to core. Redrawing them in SVG on web would change the visual output, which the spec forbids.
8. **The manifest's duplicated ProjectCard entries are fixed in Task 1**, with a uniqueness test, since Plan 5 is where `NOT_YET_PORTED` must reach empty.

## Next plans

6. **Plan 6: Close-out.** `NOT_YET_PORTED` is already empty after this plan; Plan 6 covers the remaining simulator passes marked PENDING, the README, and both packages at `0.8.0`.
