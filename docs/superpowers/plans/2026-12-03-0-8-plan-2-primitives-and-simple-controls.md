# 0.8 Plan 2 — Simple controls, cards, chrome and primitives

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port the ten non-RAC skinned families (IconButton, Tag, Chip, TextLink, Card, ProjectCard, StackCard, TopBar, Footer, BottomNav) and the 18 primitives to `bauhaus-react-native`, with no change to web class output.

**Architecture:** Plan 1's single-slot recipe grows into a **multi-slot recipe** (`Recipe<S>` = one `SlotRecipe` per named slot) with layout fields and two new state keys (`current`, and hover driven by a parent `group`). Skinned families get core types + recipes, and their web skins are refactored onto `toClassName` under a characterization snapshot. Web-only selectors that have no shared meaning (`md:` breakpoints, `[&_:focus-visible]`, the `gap-px` hairline trick) stay as literal strings in the web skin, next to the recipe call. **Primitives are look-agnostic, so they get shared prop types in core and a native implementation, but their web code is not refactored** (maintainability beats reuse: they have no looks for a recipe to vary).

**Tech Stack:** As Plan 1. pnpm 10, Node 24, TS 7, Vitest 5 (core, web), Jest + `jest-expo` + `@testing-library/react-native` (native), tsdown, Expo SDK, `react-native-svg`, `react-native-reanimated`.

**Spec:** `docs/superpowers/specs/2026-12-03-react-native-0-8-design.md`
**Previous plan:** `docs/superpowers/plans/2026-12-03-0-8-plan-1-foundation-and-button.md` (done; its Global Constraints all still apply)

## Global Constraints

- Everything in Plan 1's Global Constraints, unchanged.
- **Web output is frozen.** Every web component in this plan renders the same sorted class set on every element, for every case in the Task 1 snapshot. `vitest run` without `-u` is the gate.
- None of these families uses `react-aria-components`. Do not introduce `react-aria` here.
- **Native has no breakpoints, only width.** `md:` (768 px) behaviour is reproduced with `useIsWide()` (window width ≥ `breakpoint.md`). Below it, native renders exactly the web mobile layout.
- **Native has no hover.** The pressed state shows hover visuals (Plan 1 rule). `group-hover:` children follow the pressed state of the group's `Pressable`.
- Same prop names on both platforms. RN's `aria-label` / `aria-hidden` / `role` props are used where web uses the same attribute, so `IconButton`'s required `"aria-label"` stays one API. `aria-current="page"` becomes `accessibilityState={{ selected: true }}` on native (RN has no `aria-current`).
- `href` on native opens `Linking.openURL(href)` after `onPress`, through one shared `useLinkPress` hook.
- Any string or number child in any native slot is wrapped in `<Text>` with that slot's label style (no "Text strings must be rendered within a <Text>" crash anywhere).
- Native `<img>` props map to `Image`: `src` → `source={{ uri: src }}`, `alt` → `accessibilityLabel`. Other `<img>` attributes are web-only.
- Commits use conventional commits, no AI attribution lines.

## Review Focus

1. **Strings in container slots on native:** `<CardSoft header="Q3" footer={2024}>Body</CardSoft>` must render three `Text`s, not crash → Task 5 test.
2. **Inline links inside text on native:** `<Text>Read the <TextLinkSoft href="/d">docs</TextLinkSoft>.</Text>` must render as nested `Text` (a `Pressable` inside `Text` breaks the line) → Task 4 test.
3. **Out-of-range counts:** `FooterPlayful columns={[]}` and `columns` of length 8 must render (web clamps to 1..6 grid columns; native lays out every column it receives, never fewer) → Task 7 test.
4. **Current nav item on screen readers:** the `current` BottomNav item must expose `selected: true` and the others `selected: false` → Task 7 test.
5. **Bad numeric input on native primitives:** `ProgressRule value={NaN}`, `-1` and `2` must render widths `0%`, `0%`, `100%`, the same clamp as web → Task 9 test.

---

## File structure (end of plan)

```
packages/tokens/src/breakpoint.ts                  breakpoint = { md: 768 }
packages/core/src/recipe/types.ts                  + Recipe<S>, extended BoxStyle, CurrentStyle, group
packages/core/src/recipe/look-rules.test.ts        recipe-level look rules (grows per family task)
packages/core/src/<family>/{types,recipe-playful,recipe-soft,recipe-swiss}.ts   ×10 families
packages/core/src/primitives/types.ts              prop types for the 18 primitives
packages/core/src/manifest.ts                      PORTED list replaces the inline filter
packages/react/src/test/class-snapshot.ts          snapshot helper (all elements, not just root)
packages/react/src/components/simpleClasses.characterization.test.tsx (+ __snapshots__)
packages/react/src/adapter/{class-map,to-class-name}.ts   extended tables
packages/react-native/src/lib/{label-children.tsx,use-link-press.ts,use-is-wide.ts,a11y.ts}
packages/react-native/src/adapter/to-style.ts      multi-slot: toStyles()
packages/react-native/src/components/_base/<Family>/        ×10
packages/react-native/src/components/{playful,soft,swiss}/<Family><Look>/   ×30
packages/react-native/src/components/primitives/<Name>/     ×18
apps/expo-smoke/                                    one screen per group
```

---

### Task 1: Characterization snapshots for every component in this plan

Written and committed **before** any of these components change.

**Files:**
- Create: `packages/react/src/test/class-snapshot.ts`, `packages/react/src/components/simpleClasses.characterization.test.tsx`
- Modify: `packages/react/src/components/buttonClasses.characterization.test.tsx` (use the helper; its snapshot must not change)

**Interfaces:**
- Produces: `classTree(root: Element): string[]` — one line per element in document order, `"<tag> <sorted de-duplicated classes>"`, elements with no class included as `"<tag>"`.

- [ ] **Step 1: Write the test.** One `it.each` per family, each case named `"<Component> <combination>"`, snapshotting `classTree(container)`:
  - IconButton ×3 looks: variant × size × `href` present/absent.
  - Tag: Playful × 9 `FillColor`, Soft × 4 `SoftTone`, Swiss default.
  - Chip ×3: with and without `icon`.
  - TextLink ×3: `arrow` ∈ {undefined, right, up-right, down}.
  - Card ×3: with/without `header`, `footer`, `href`.
  - ProjectCard ×3: colour/tone × with/without `tag`, `media`, `description`; `headingLevel` 2 and 3.
  - StackCard ×3: colour/tone × with/without `action`.
  - TopBar ×3: with/without `meta` (2 items), `action`.
  - Footer ×3: `columns` length 1, 3, 6, 8; with/without `bottom`.
  - BottomNav ×3: 3 items with the second `current`; `showLabels` true/false.
  - Each of the 18 primitives: every value of each enum prop once (size, color, cols, gap, ruled, direction, rings, pad, ahead, offsets, `as`), plus `echo` for DisplayHeading and `label` present/absent for ProgressRule.
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react test characterization`. Expected: PASS, new snapshot written, `buttonClasses` snapshot unchanged.
- [ ] **Step 3:** Commit with `test: pin web classes for simple controls, cards, chrome and primitives`.

### Task 2: Multi-slot recipes and the shared native helpers

**Files:**
- Create: `packages/tokens/src/breakpoint.ts`, `packages/core/src/recipe/look-rules.test.ts`, `packages/react-native/src/lib/{label-children.tsx,use-link-press.ts,use-is-wide.ts,a11y.ts}` (+ tests)
- Move: `packages/react-native/src/components/_base/Button/label-children.tsx` → `src/lib/label-children.tsx` (update ButtonBase import)
- Modify: `packages/core/src/recipe/types.ts`, `packages/core/src/manifest.ts`, `packages/react/src/adapter/{class-map,to-class-name}.ts` (+ test), `packages/react-native/src/adapter/to-style.ts` (+ test)

**Interfaces:**
- Produces:

  ```ts
  // tokens
  export const breakpoint: { md: 768 };

  // core/recipe/types.ts — additions; existing fields unchanged
  export type BoxStyle = /* Plan 1 fields */ & {
    layout?: "inlineCenter" | "row" | "column" | "inline";   // inline = text-flow (web: inline / items-baseline)
    align?: "start" | "center" | "end" | "baseline" | "stretch";
    justify?: "start" | "center" | "end" | "between";
    grow?: boolean; shrink0?: boolean; self?: "start";
    py?: number; p?: number; pt?: number; pb?: number; pl?: number;
    w?: number | "full"; size?: number; minH?: number;
    position?: "relative" | { absolute: { top?: number; right?: number; bottom?: number; left?: number } };
    overflowHidden?: boolean;
    borderSide?: "top" | "bottom" | "left";               // with `border`, only that side
    underline?: { thickness: 1 | 2 | 4; offset: 2 | 4 };
    leading?: "none" | "tight" | "normal";
    weight?: FontWeightToken | "light" | "semibold";
    hidden?: boolean;                                      // aria-hidden + not focusable
  };
  export type CurrentStyle = { bg?: ColorToken; fg?: ColorToken; border?: { width: 1 | 2; color: ColorToken }; dot?: ColorToken };
  export type SlotRecipe = /* Plan 1 fields */ & {
    group?: boolean;            // web: "group"; native: owns the pressed state its children read
    hoverFrom?: "group";        // web: group-hover:*; native: applied when the group is pressed
    current?: CurrentStyle;     // web: aria-[current=page]:*; native: applied when the item is current
    shadow?: "hard";            // static hard shadow (Playful card), distinct from `lift`
  };
  export type Recipe<S extends string> = Record<S, SlotRecipe>;
  // Button keeps returning { root: SlotRecipe }, which is Recipe<"root">.

  // manifest.ts
  export const PORTED: readonly string[];          // replaces the inline Button filter
  export const NOT_YET_PORTED = COMPONENTS.filter((n) => !PORTED.includes(n) && !(n in WEB_ONLY));

  // web adapter
  toClassName(slot: SlotRecipe): string;            // unchanged signature, more tables

  // native adapter
  export type SlotState = PressState & { groupPressed?: boolean; current?: boolean };
  toStyle(slot: SlotRecipe, state: SlotState): { container: ViewStyle; label: TextStyle; shadow?: ViewStyle };
  toStyles<S extends string>(recipe: Recipe<S>, state: SlotState): Record<S, ReturnType<typeof toStyle>>;

  // native lib
  labelChildren(children: ReactNode, labelStyle: StyleProp<TextStyle>): ReactNode[];   // moved, unchanged
  useLinkPress(o: { href?: string; onPress?: (e: GestureResponderEvent) => void; disabled?: boolean }): ((e: GestureResponderEvent) => void) | undefined;
  useIsWide(): boolean;                                           // useWindowDimensions().width >= breakpoint.md
  export const HIDDEN: { accessibilityElementsHidden: true; importantForAccessibility: "no-hide-descendants" };
  ```

- [ ] **Step 1: Write the failing tests:**
  - `to-class-name.test.ts`: `{ box: { layout: "row", py: 1 } }` → contains `flex` and `py-1`; `{ hoverFrom: "group", hover: { fg: "red" } }` → `group-hover:text-bh-red`; `{ current: { bg: "yellow" } }` → `aria-[current=page]:bg-bh-yellow`; `{ box: { borderSide: "top", border: { width: 1, color: "rule" } } }` → `border-t` and `border-bh-rule`, not `border`. The existing "no `${` in class-map.ts" check still passes.
  - `to-style.test.ts`: `{ box: { py: 1, p: 6 } }` → `paddingVertical: 4`, `padding: 24`; `position: { absolute: { top: 0, left: 0 } }` → `position: "absolute", top: 0, left: 0`; `current: { bg: "yellow" }` → yellow only when `state.current`; `hoverFrom: "group"` → hover applied only when `state.groupPressed`, never for `state.pressed`; `borderSide: "bottom"` → `borderBottomWidth` only; `underline` → `textDecorationLine: "underline"`; `shadow: "hard"` → `shadow` view at `shadow.hard` offsets without needing `pressed`.
  - `use-link-press.test.ts`: disabled → `undefined`; `href` → calls `onPress` then `Linking.openURL(href)` once; no `href` and no `onPress` → `undefined`.
  - `use-is-wide.test.ts`: mock `useWindowDimensions` at 767 → false, 768 → true.
  - `look-rules.test.ts`: a table `RECIPES: { look: "playful"|"soft"|"swiss"; name: string; recipe: Recipe<string> }[]` (Button entries only for now) with the rules: **Soft** — no slot has `border`, `lift` or `shadow`; **Swiss** — no `lift`/`shadow`, `radius` only `"none"` or `"full"`; **Playful** — `radius` never `"soft"`.
  - Parity: `NOT_YET_PORTED` equals `COMPONENTS` minus the three Buttons (same as before the refactor).
- [ ] **Step 2:** Run `pnpm --filter @bauhaus/core test && pnpm --filter bauhaus-react test adapter && pnpm --filter bauhaus-react-native test`. Expected: FAIL on the new cases.
- [ ] **Step 3:** Implement. Class-map gets only literal tables (`FLEX_DIR`, `ALIGN`, `JUSTIFY`, `PADDING_Y`, `PADDING`, `GROUP_HOVER_TEXT`, `CURRENT_BG`, …); add an entry only when a later task needs it, and never derive a class with a template string. Native `ButtonBase` switches to `useLinkPress` and the moved `labelChildren`.
- [ ] **Step 4:** Run every test in all four packages, `pnpm lint:boundaries`, `pnpm check:parity`. Expected: PASS; both characterization snapshots unchanged.
- [ ] **Step 5:** Commit with `feat(core): add multi-slot recipes with group, current and layout keys`.

---

**Family tasks (3–7) all follow the same steps.** For each family:

1. **Core:** move the prop types from the web skins into `packages/core/src/<family>/types.ts` (same names, DOM-free: `ReactNode` slots, `href?: string`). Add `recipe-{playful,soft,swiss}.ts` and `<FAMILY>_DEFAULTS`. Add the family's recipes to `RECIPES` in `look-rules.test.ts` and write the family-specific recipe tests listed in the task. Run them: FAIL, then implement: PASS.
2. **Web:** skins import the types from `@bauhaus/core` and build classes with `toClassName` per slot. Web-only literals (named in the task) are appended with `cn(toClassName(r.slot), WEB_ONLY_LITERAL)` and a one-line comment saying why. Run `pnpm --filter bauhaus-react test` without `-u`: Task 1 snapshot unchanged and existing tests green.
3. **Native:** add `_base/<Family>/<Family>Base.tsx` (≤ ~30 lines, renders slots only) and the three skins (defaults → recipe → `toStyles` → base), each with `index.ts` and a test. Export them from `src/index.ts` with the same type names as web. Write the native tests listed in the task first: FAIL, then implement: PASS.
4. **Manifest:** add the family's names to `PORTED`. Run `pnpm lint:boundaries && pnpm check:parity`: PASS.
5. **Commit** with the message given in the task.

Native extras for every component: `style?: StyleProp<ViewStyle>`, `testID?: string`. Pressable ones also get `onPress?` and `accessibilityLabel?` (Plan 1's `NativeButtonExtras`).

### Task 3: Tag, Chip and IconButton

**Interfaces:**
- Produces (core): `TagPlayfulOwnProps { color?: FillColor; children }`, `TagSoftOwnProps { tone?: SoftTone; children }`, `TagSwissOwnProps { children }`; `ChipOwnProps { icon?: ReactNode; children }`, recipes return `Recipe<"root" | "icon">`; `IconButtonVariant = "solid" | "outline"`, `IconButtonOwnProps = ButtonOwnProps & { "aria-label": string; variant?; size? }`, recipes return `{ root }` and are consumed by Plan 1's `ButtonBase` on both platforms. Defaults: Tag Playful `yellow`, Tag Soft `neutral`; IconButton Playful/Soft `solid`, Swiss `outline`; size `md` (size 8/11/14).

- [ ] Core tests: IconButtonSwiss recipe `radius: "full"` (it is the Swiss pill exception), IconButtonSoft `outline` → `bg: "sand"` with `hover: { darken: "sand" }`, TagPlayful `color: "ink"` → `fg` is the `TEXT_ON.ink` token.
- [ ] Native tests: `IconButtonSoft aria-label="Close"` → `getByRole("button", { name: "Close" })`; Chip `icon` is hidden from accessibility (`HIDDEN` props on its wrapper); `TagSoft tone="red"` background equals `SOFT_HEX.red`.
- [ ] Commit with `feat(native): add Tag, Chip and IconButton in all looks`.

### Task 4: TextLink and ArrowLink

ArrowLink is a primitive, but it is the same native problem as TextLink, so it lands here. It is the one primitive whose web code moves onto a recipe (`arrowLinkRecipe({ size, direction })`), because the hover/underline/arrow-nudge rules are the same shape as TextLink's.

**Interfaces:**
- Produces (core): `TextLinkArrow = "right" | "up-right" | "down"`, `TextLinkOwnProps { href: string; arrow?: TextLinkArrow; children }` (Soft default `arrow: "right"`), recipes `Recipe<"root" | "arrow">`; `ArrowLinkDirection`, `ArrowLinkSize = "sm" | "md" | "lg" | "hero"`, `ArrowLinkOwnProps`, `arrowLinkRecipe(): Recipe<"root" | "label" | "arrow">`. Arrow glyphs `→ ↗ ↓` exported as `ARROW_GLYPH: Record<TextLinkArrow, string>`.
- Web-only literals: `motion-safe:group-hover:translate-x-1` (ArrowLink arrow), `md:text-8xl` (ArrowLink hero).
- **Native renders a link as `<Text accessibilityRole="link" onPress={useLinkPress(...)}>`, never a `Pressable`,** so it flows inside a paragraph. Pressed visuals use `Text`'s `onPressIn`/`onPressOut` with local state. ArrowLink hero uses `useIsWide()` to pick the `md:` size.

- [ ] Core tests: TextLinkSwiss has no `underline` until hover (`hover` adds it); TextLinkPlayful `arrow` slot has no underline.
- [ ] Native tests: **Review Focus 2** — `render(<Text>Read the <TextLinkSoft href="/d">docs</TextLinkSoft>.</Text>)` does not throw, `getByRole("link", { name: /docs/ })` exists and its host type is `Text`; pressing it calls `Linking.openURL("/d")`; the arrow glyph is hidden from accessibility; ArrowLink `size="hero"` font size differs at width 767 vs 768.
- [ ] Commit with `feat(native): add TextLink and ArrowLink`.

### Task 5: Card and StackCard

**Interfaces:**
- Produces (core): `CardOwnProps { header?: ReactNode; footer?: ReactNode; href?: string; children }`, recipes `Recipe<"root" | "header" | "body" | "footer">` taking `{ linked: boolean }`; `StackCardPlayfulOwnProps { color?: FillColor; action?; children }` (default `red`), Soft `tone` (default `red`), Swiss none; recipes `Recipe<"root" | "spine" | "body" | "action">`.
- Web-only literals: `[&_:focus-visible]:outline-bh-paper` (CardSoft; native has no focus ring).
- Native: `CardBase` renders a `View` when there is no `href`, and a `Pressable` with `accessibilityRole="link"` when there is. CardPlayful's static hard shadow uses `shadow: "hard"`; with `href`, pressed shows `hardLg` + lift (the web hover).

- [ ] Core tests: CardPlayful linked → `lift: true` on root; CardSoft linked → `hover: { darken: "neutral" }`; StackCardPlayful spine is `position: { absolute: { top: 0, bottom: 0, left: 0 } }` with `w: 2`.
- [ ] Native tests: **Review Focus 1** — `<CardSoft header="Q3" footer={2024}>Body</CardSoft>` renders and `getByText("Q3")`, `getByText("2024")`, `getByText("Body")` are all `Text` hosts with the slot's label colour; Card with `href` has role `link` and opens the URL; without `href` it has no role; StackCard spine is hidden from accessibility.
- [ ] Commit with `feat(native): add Card and StackCard`.

### Task 6: ProjectCard

**Interfaces:**
- Consumes: Task 3 Tag skins (ProjectCard renders `Tag<Look>` for its `tag` prop on both platforms).
- Produces (core): `ProjectCardOwnProps { href: string; initial: string; title: string; description?: string; media?: ReactNode; headingLevel?: 2 | 3; includeVisibleTextInName?: boolean }`, plus per look `tag?: { label: string; color?: FillColor }` (Playful, default `ink`), `{ label; tone?: SoftTone }` (Soft), `{ label }` (Swiss); `color` (Playful, default `orange`), `tone` (Soft, default `blue`). Recipes `Recipe<"root" | "initial" | "media" | "body" | "title" | "description" | "arrow">`. ProjectCardSwiss `root.group: true`, `initial` and `title` use `hoverFrom: "group"`.
- Web-only literals: none expected; if one is needed, name it in the commit body.
- Native: whole card is a `Pressable` link. Its accessible name is `title` (web's `aria-labelledby`), or the visible text when `includeVisibleTextInName`. The title `Text` gets `accessibilityRole="header"`; `headingLevel` has no native counterpart and is accepted and ignored. The Soft media wrapper gets `filter: [{ grayscale: 1 }]`. **First verify** in the RN docs for the Expo SDK's RN version which platforms honour `filter: grayscale`; if iOS does not, keep it (Android honours it) and add the divergence to the README's native notes.

- [ ] Core tests: Swiss `title.hoverFrom === "group"` and `root.group === true`; Soft tag slot is absolutely positioned at top/left 4.
- [ ] Native tests: `getByRole("link", { name: "Atlas" })` for `title="Atlas"`; pressing the card with ProjectCardSwiss puts the title in its hover colour (group-pressed); the arrow and `initial` are hidden from accessibility; the Tag renders with the right look.
- [ ] Commit with `feat(native): add ProjectCard`.

### Task 7: TopBar, Footer and BottomNav

**Interfaces:**
- Produces (core): `TopBarOwnProps { brand: ReactNode; meta?: ReactNode[]; action?: ReactNode }`, recipes `Recipe<"root" | "brand" | "meta" | "action">`; `FooterOwnProps { columns: ReactNode[]; bottom?: ReactNode }`, recipes `Recipe<"root" | "grid" | "column" | "bottom">`, `footerColumns(n: number): 1|2|3|4|5|6` (clamp, shared); `BottomNavItem { href: string; label: string; icon: ReactNode; current?: boolean }`, `BottomNavOwnProps { label: string; items: BottomNavItem[]; showLabels?: boolean }`, recipes `Recipe<"root" | "list" | "item" | "link" | "icon" | "label">` whose `link.current` carries the current style (Soft: `dot: "yellow"`).
- Web-only literals: `hidden md:block` (TopBar meta), `md:grid-cols-N` from a literal table keyed by `footerColumns(n)`, `GRID_RULED` / `gap-px` hairline and `[&>*]:bg-*` (Footer), `divide-x` (TopBar), `after:*` dot (BottomNavSoft, native draws it as a `View`), `sr-only` (hidden labels).
- Native: TopBar `meta` renders only when `useIsWide()`. Footer stacks columns below `md`; at `md` and up it lays them in rows of `footerColumns(n)` with explicit 1 px separator `View`s for the Swiss hairline and Playful rules. BottomNav items are `Pressable` links; hidden labels become each item's `accessibilityLabel`; the nav root gets `accessibilityLabel={label}` (RN has no navigation role), and each item gets `accessibilityRole="link"`. These are links, not tabs, so do not use `tablist`.

- [ ] Core tests: `footerColumns(0) === 1`, `footerColumns(3) === 3`, `footerColumns(8) === 6`; BottomNavSoft `link.current.dot === "yellow"`; BottomNavSwiss current adds a top border, no `lift`.
- [ ] Native tests: **Review Focus 3** — `FooterPlayful columns={[]}` renders; with 8 columns at width 1024 all 8 column texts are present; **Review Focus 4** — BottomNav with the second item `current`: its link has `accessibilityState.selected === true`, the others `false`; `showLabels={false}` → labels not rendered as text but each link's accessible name is its label; TopBar `meta` absent at 767 px and present at 768 px.
- [ ] Commit with `feat(native): add TopBar, Footer and BottomNav`.

---

**Primitive tasks (8–10).** No recipes and no web refactor (see Architecture). For each primitive:

1. Move its prop types (and enum types like `GridCols`, `NumberColor`, `RuledListItem`) into `packages/core/src/primitives/types.ts`; the web component imports them. Web tests and the Task 1 snapshot stay green.
2. Write the native tests listed, run: FAIL. Implement `packages/react-native/src/components/primitives/<Name>/` with `StyleSheet` values read from `@bauhaus/tokens` (`space`, `text`, `color`, `font`) — never a hard-coded hex or font name. Run: PASS.
3. Export from native `src/index.ts`, add to `PORTED`, run parity: PASS.

Semantic elements map to roles: headings → `accessibilityRole="header"`; `<ol>`/`<ul>` → `accessibilityRole="list"` on native (iOS ignores it; acceptable); `<blockquote>`, `<cite>`, `<time>` → plain `View`/`Text`.

### Task 8: Text primitives — DisplayHeading, HighlightText, SectionLabel, QuoteBlock, BigNumber, IndexCounter, NumberStepper, Wordmark

- Responsive sizes (DisplayHeading, BigNumber if any) use `useIsWide()` to choose between the web base and `md:` size.
- DisplayHeading `echo` is an absolutely positioned hidden copy behind the heading.
- `HighlightText.Mark` stays a static property on native and renders nested bold `Text`.
- **Wordmark on native is static:** font size `0.18 × window width`, no scroll-driven shrink and no sticky (the web effect relies on `animation-timeline: scroll()`). Add it to the README's native notes.

- [ ] Native tests: `DisplayHeading` has role `header` and its `echo` copy is hidden from accessibility; `IndexCounter current={1} total={5}` shows `01` and its accessible label is `"1 of 5"` (the web `sr-only` text); `NumberStepper value={3} ahead={2}` shows `03`, `04`, `05` with the two ahead hidden from accessibility; `Wordmark` font size is `0.18 × width` for a mocked width of 400.
- [ ] Commit with `feat(native): add text primitives`.

### Task 9: Layout primitives — Container, Grid, RuledList, StatColumns, Timeline, Stepper, ProgressRule

- Grid: native lays children in rows of `cols` (1 below `md`, matching web) with `gap` from `space()`; `ruled` draws 1 px separator `View`s.
- StatColumns: stacked with horizontal rules below `md`, columns with vertical rules from `md`; reuses native `BigNumber`.
- RuledList offsets are percentage `paddingLeft` (`0 | 12.5% | 25% | 37.5%`, same as web).
- Stepper: current step `accessibilityState={{ selected: true }}`; the dashed connector uses `borderStyle: "dashed"`.
- ProgressRule: same clamp as web, extracted to core as `clampProgress(v: number): number` (NaN → 0) and used by both.

- [ ] Core test: `clampProgress(NaN) === 0`, `clampProgress(-1) === 0`, `clampProgress(2) === 1`, `clampProgress(0.4) === 0.4`.
- [ ] Native tests: **Review Focus 5** — `ProgressRule value={NaN|-1|2}` fill width `"0%"`, `"0%"`, `"100%"`; with `label` it has `accessibilityRole="progressbar"` and `accessibilityValue={{ min: 0, max: 100, now: 40 }}` for `0.4`, without `label` it is hidden; `Grid cols={3}` shows one column at 767 px and three per row at 768 px; Stepper `current={1}` marks only the second step selected.
- [ ] Commit with `feat(native): add layout primitives`.

### Task 10: Media primitives — Avatar, MediaBlock

- Avatar: `Image` with `source={{ uri: src }}`, `accessibilityLabel={alt}`, `resizeMode="cover"`, concentric rings as absolutely positioned bordered `View`s (`rings` 0–3, inset 8/16/24 px, as web `-inset-2/4/6`).
- MediaBlock: coloured block from `HEX[color]` behind the image; grayscale per the Task 6 decision.

- [ ] Native tests: `Avatar src="x.png" alt="Ada"` → `getByLabelText("Ada")` is an `Image` with `source.uri === "x.png"`; `rings={3}` renders three ring views, all hidden from accessibility; `MediaBlock color="red"` block background is `HEX.red`.
- [ ] Commit with `feat(native): add Avatar and MediaBlock`.

### Task 11: Fixture screens, checks and simulator pass

**Files:**
- Modify: `apps/expo-smoke/` — add one screen per group (controls, cards, chrome, primitives) rendering every component in every look and variant.
- Modify: `README.md` native section — the platform divergences recorded in Tasks 6 and 8 (grayscale, Wordmark), and that `md` is width-based on native.

- [ ] **Step 1:** Run the full CI list from Plan 1 Task 10 locally. Expected: all pass; `check:parity` lists only families from Plans 3–5 as not yet ported.
- [ ] **Step 2:** `grep -r "@bauhaus/" apps/expo-smoke/dist` after `expo export`. Expected: nothing.
- [ ] **Step 3:** Manual pass on one iOS simulator and one Android emulator, per look: pressed visuals (Playful lift, Swiss hover colours, Soft darken), ProjectCardSwiss group press, BottomNav current styles, TopBar meta on a tablet-width simulator, VoiceOver/TalkBack names for IconButton, BottomNav and ProjectCard. Record results in the commit body.
- [ ] **Step 4:** Commit with `test(native): cover simple controls, cards, chrome and primitives in the Expo fixture`.

---

## Calls made in this plan (author to check)

1. **Primitives keep their web code.** They get shared types and a native implementation, not recipes (ArrowLink is the exception). Reason: they have no looks, so a recipe layer adds indirection with nothing to vary.
2. **Web-only selectors stay as literals in web skins** (`md:`, `[&_…]`, `gap-px`, `after:`, `sr-only`) rather than growing the recipe model for them.
3. **`md` on native = window width ≥ 768**, so tablets get the web desktop layout.
4. **Wordmark is static on native**; grayscale may be Android-only (verified in Task 6).

## Next plans (unchanged order)

3. **Plan 3: Forms** — Field parts, TextField, TextArea, Checkbox, Switch, RadioGroup, Select. RAC → react-stately/react-aria.
4. **Plan 4: Overlays and collections** — Modal, MenuOverlay, Toast, Tabs, DateStrip, Table, Carousel.
5. **Plan 5: Charts and decorations.**
6. **Plan 6: Close-out.**
