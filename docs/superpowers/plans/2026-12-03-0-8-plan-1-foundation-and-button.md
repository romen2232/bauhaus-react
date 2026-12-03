# 0.8 Plan 1 — Monorepo foundation and Button vertical slice

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the repo into a pnpm monorepo with private `@bauhaus/tokens` and `@bauhaus/core` packages bundled into public `bauhaus-react` and `bauhaus-react-native`. Prove the architecture end to end with Button (Playful, Soft and Swiss) on both platforms.

**Architecture:** Tokens are plain TS objects, and `theme.css` is generated from them. Core holds the shared prop types, the `use-*.ts` behaviour hooks and the **recipes**: per-look functions that return token references, never classes or styles. Each public package has an adapter that turns recipes into literal Tailwind classes (web) or `StyleSheet` values (native), plus ~20-line base components that only render.

**Tech Stack:** pnpm 10 workspaces, Node 24, TS 7 (+ `typescript5` alias), Vite 8 / Vitest 5 (web), tsdown (library builds), Jest + `jest-expo` + `@testing-library/react-native` (native), Expo SDK (current at start), `react-native-svg`, `react-native-reanimated`, `react-native-gesture-handler`.

**Spec:** `docs/superpowers/specs/2026-12-03-react-native-0-8-design.md`

## Global Constraints

- Shared packages (`packages/tokens`, `packages/core`) import neither `react-dom` nor `react-native` (nor `react-aria`, `react-aria-components`, or DOM globals).
- `bauhaus-react` users see no breaking change: same exports, same props, same `theme.css` variable names and override contract, and the **same set of classes** per component state.
- Web class output stays **static string literals** in shipped code (Tailwind scans `dist`).
- No built `dist` file of a public package may import `@bauhaus/*`. Private code is bundled in.
- Native peers are limited to `react-native-svg`, `react-native-reanimated` and `react-native-gesture-handler`. There are no `expo-*` runtime imports in the library.
- The library does not load fonts. Native font family names are fixed: `Outfit-Regular|Bold|Black`, `Inter-Regular|Bold`, `InterTight-Regular|Bold`.
- Native has no hover. **Rule for this plan: on native, the pressed state shows the web hover visuals** (Playful lift + hard shadow, Swiss hover colours, Soft darken). Reduce-motion drops the translate but keeps the colour and shadow.
- Interactive native components expose `accessibilityRole`, label and state.
- Same API, platform-native behaviour. Web keeps DOM props (`onClick`, `className`). Native gets `onPress`, `style`, `testID` and `accessibilityLabel`, and `href` opens the URL with `Linking.openURL`.
- Both public packages are versioned `0.8.0`. Nothing is published to npm.
- Commits use conventional commits with no AI attribution lines.

## Review Focus

1. **Leaking private imports:** an app installing `bauhaus-react` hits `Cannot find module '@bauhaus/core'` → Task 5 smoke asserts no `@bauhaus/` specifier in `dist/**/*.{js,d.ts}`.
2. **Theme overrides:** a user overriding `--color-bh-red` expects the Swiss accent to follow → Task 3 asserts the generated `--color-bh-accent` is `var(--color-bh-red)`, not a hex value.
3. **Mixed children on native:** `<ButtonPlayful>Save <Icon/></ButtonPlayful>` must not crash with "Text strings must be rendered within a <Text>" → Task 9 test.
4. **Disabled native link:** pressing a disabled `href` button must call neither `Linking.openURL` nor `onPress` → Task 9 test.
5. **Reduce motion on native:** with reduce-motion on, pressing a Playful button shows the shadow with no translate → Task 9 test.

---

## File structure (end of plan)

```
pnpm-workspace.yaml                 packages: ["packages/*", "apps/*"]
package.json                        private root: workspace scripts, site scripts, packageManager, engines
site/                               unchanged location; aliases point to packages/react/src
apps/expo-smoke/                    Expo fixture app (Metro resolution smoke)
scripts/check-boundaries.ts         lint boundary (Task 4)
scripts/check-parity.ts             component parity (Task 4)
.github/workflows/ci.yml            monorepo CI (Task 10); pages.yml paths updated (Task 1)
packages/tokens/src/{color,font,radius,shadow,space,type,motion,index}.ts
packages/tokens/src/theme-css.ts    generator → string
packages/core/src/manifest.ts       component list + WEB_ONLY + NOT_YET_PORTED
packages/core/src/color/mix.ts      sRGB mix for native "darken"
packages/core/src/recipe/types.ts   SlotRecipe, BoxStyle, HoverStyle
packages/core/src/button/{types,use-button,recipe-playful,recipe-soft,recipe-swiss}.ts
packages/react/                     today's src/, .storybook/, consumer-smoke/, configs (moved)
packages/react/src/adapter/{class-map,to-class-name}.ts
packages/react-native/src/adapter/{style-map,to-style}.ts
packages/react-native/src/components/{_base/Button,playful/ButtonPlayful,soft/ButtonSoft,swiss/ButtonSwiss}/
```

Private packages export **source** (`"exports": { ".": "./src/index.ts" }`, `"private": true`) and are never built on their own.

---

### Task 1: Workspace scaffold and move the web package

**Files:**
- Create: `pnpm-workspace.yaml`, `packages/react/package.json` (today's root `package.json` minus site scripts and site-only devDeps)
- Move with `git mv`: `src/`, `.storybook/`, `consumer-smoke/`, `vite.config.ts`, `vitest.setup.ts`, `tsconfig.json`, `tsconfig.build.json` → `packages/react/`
- Modify: root `package.json` (private, `"packageManager": "pnpm@10.<current>"`, `"engines": {"node": ">=24"}`, keeps `site:*` scripts, adds `"bauhaus-react": "workspace:*"` devDep), `site/vite.config.ts`, `site/vitest.config.ts`, `site/tsconfig.json` (alias → `../packages/react/src/index.ts`), `site/scripts/extract-props.ts` (`SRC` → `packages/react/src/`, entry → `packages/react/src/index.ts`), `.github/workflows/pages.yml` (path `src/**` → `packages/**`), `.gitignore` (`dist` patterns still match nested)

**Interfaces:**
- Produces: `pnpm --filter bauhaus-react <script>` runs every former root library script (`test`, `typecheck`, `build`, `smoke`, `storybook`).

- [ ] **Step 1:** Create the workspace, move the files, and fix the relative paths (`copy-theme-css`, `consumer-smoke/input.css`, the storybook glob).
- [ ] **Step 2:** Run `pnpm install && pnpm --filter bauhaus-react test && pnpm --filter bauhaus-react typecheck && pnpm --filter bauhaus-react smoke`. Expected: all pass, with the same test count as before the move (record it from `main` first).
- [ ] **Step 3:** Run `pnpm site:typecheck && pnpm site:test && pnpm site:build`. Expected: all pass, and `site/src/generated/props.json` has the same component keys as on `main`.
- [ ] **Step 4:** Commit with `refactor: move the web library into packages/react workspace`.

### Task 2: Characterization tests for web Buttons

The safety net for every later web change. It must be written and committed **before** any Button code changes.

**Files:**
- Create: `packages/react/src/components/buttonClasses.characterization.test.tsx`
- Create (generated): `packages/react/src/components/__snapshots__/buttonClasses.characterization.test.tsx.snap`

- [ ] **Step 1: Write the test.** For every combination, render the component and snapshot the **sorted, de-duplicated** class list of the root element, keyed by the combination name:
  - `ButtonPlayful`: variant ∈ {solid, outline, color} × size ∈ {sm, md, lg} × color ∈ all 9 `FillColor` (only for `color`, otherwise default) × disabled ∈ {false, true} × form ∈ {button, link}
  - `ButtonSoft`: variant × size × tone ∈ all 4 `SoftTone` (only for `color`) × disabled × form
  - `ButtonSwiss`: variant × size × disabled × form

  ```ts
  const classesOf = (el: Element) => [...new Set(el.className.split(/\s+/).filter(Boolean))].sort();
  it.each(cases)("%s", (_name, ui) => {
    const { container } = render(ui);
    expect(classesOf(container.firstElementChild!)).toMatchSnapshot();
  });
  ```
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react test buttonClasses`. Expected: PASS, and the snapshot file is written.
- [ ] **Step 3:** Commit the test and snapshot with `test(button): pin web button classes before the refactor`.

### Task 3: `@bauhaus/tokens` and the generated `theme.css`

**Files:**
- Create: `packages/tokens/package.json`, `packages/tokens/src/*.ts`, `packages/tokens/src/theme-css.test.ts`
- Create: `packages/react/scripts/write-theme-css.ts`. It writes `buildThemeCss()` to `packages/react/src/theme.css` and runs before `build` and `test` in packages/react.

**Interfaces:**
- Produces:
  - `color: { readonly paper: "#f4efe6"; … }`. Keys are exactly today's `--color-bh-*` names in camelCase (`paperWhite`, `mutedText`). `accent` is `{ ref: "red" }`, not a hex value.
  - `type ColorToken = Exclude<keyof typeof color, "accent"> | "accent"`
  - `font: Record<"display"|"body"|"grotesk"|"mono", { css: string; native: Partial<Record<"normal"|"bold"|"black", string>> }>`. `css` is today's stack verbatim. `native` uses the family names from Global Constraints.
  - `radius: { soft: 20 }`, `shadow: { hard: { x: 4, y: 4, color: "ink" }, hardLg: { x: 8, y: 8, color: "ink" } }`
  - `space(unit: number): number`, which returns `unit * 4`
  - `text: { xs: {size:12,line:16}, sm: {size:14,line:20}, base: {size:16,line:24}, label11: {size:11,line:16} }`
  - `tracking: { normal: 0, wide: 0.025, label: 0.1 }` (em)
  - `keyframesCss: string`, the four `@keyframes` blocks verbatim. `animate` holds the four `--animate-bh-*` values.
  - `FillColor`, `SoftTone` and `HEX`, `SOFT_HEX`, `SWISS_HEX`, `TEXT_ON`, `SOFT_TONE_TEXT_ON` move here from `lib/palette.ts`. The web `lib/palette.ts` re-imports them and keeps its class maps.
  - `buildThemeCss(): string`

- [ ] **Step 1: Write the failing tests** in `theme-css.test.ts`:
  - `"declares the same variables with the same values as 0.7"`: parse every `--name: value;` from `buildThemeCss()` and from the committed 0.7 file (fixture copied to `packages/tokens/src/__fixtures__/theme-0.7.css`). Expect equal maps.
  - `"keeps the accent as a reference to red"`: `expect(css).toContain("--color-bh-accent: var(--color-bh-red);")`.
  - `"wraps tokens in @theme static and includes the keyframes"`: `/^@theme static \{/m` and each of `bh-spin|bh-slide|bh-grow|bh-wordmark`.
- [ ] **Step 2:** Run `pnpm --filter @bauhaus/tokens test`. Expected: FAIL (`buildThemeCss` not defined).
- [ ] **Step 3:** Implement the token objects and `buildThemeCss()`. Keep the 0.7 comments (contrast notes) as a `note` field on the colour entries, emitted as `/* … */`.
- [ ] **Step 4:** Run the tokens tests, then `pnpm --filter bauhaus-react test && pnpm --filter bauhaus-react smoke`. Expected: all PASS, and the Task 2 snapshot is unchanged.
- [ ] **Step 5:** Commit with `feat(tokens): add token objects and generate theme.css from them`.

### Task 4: `@bauhaus/core` skeleton, boundary lint, and parity check

`typescript-eslint` cannot run on TS 7 (it has no JS compiler API). That's why the boundary is a dependency-free script.

**Files:**
- Create: `packages/core/package.json` (deps: `@bauhaus/tokens: workspace:*`, `react-stately`; peer: `react`), `packages/core/src/index.ts`, `packages/core/src/manifest.ts`
- Create: `scripts/check-boundaries.ts`, `scripts/check-boundaries.test.ts`, `scripts/check-parity.ts`, `scripts/check-parity.test.ts`
- Modify: root `package.json` scripts `lint:boundaries`, `check:parity` (`node --experimental-strip-types scripts/…`)

**Interfaces:**
- Produces:
  - `manifest.ts`: `export const COMPONENTS: readonly string[]` (every component name exported today by `bauhaus-react`, i.e. all of `src/index.ts` `export *` component names), `export const WEB_ONLY: Readonly<Record<string, string>>` (name → reason; empty), `export const NOT_YET_PORTED: readonly string[]` (everything except the three Buttons at the end of this plan; **must be empty before 0.8 merges**).
  - `findBoundaryViolations(files: {path: string; source: string}[]): {path: string; specifier: string}[]`. It flags `import`/`export … from`/`require()` specifiers matching `/^(react-dom|react-native|react-aria|react-aria-components|@react-aria\/)/` and bare `window.`/`document.` usage.
  - `findParityGaps(input: { components: string[]; webOnly: Record<string,string>; notYetPorted: string[]; webExports: string[]; nativeExports: string[] }): string[]`. It returns human-readable gap messages.

- [ ] **Step 1: Write the failing tests:**
  - boundaries: `import x from "react-native"` → one violation. `export * from "react-dom/client"` → one. `import { useState } from "react"` → none. `document.title` → one.
  - parity: a component missing from native and not in `WEB_ONLY`/`NOT_YET_PORTED` → `["ButtonSwiss: missing from bauhaus-react-native"]`. A component in `WEB_ONLY` → none. A name in `NOT_YET_PORTED` that is now exported by both → `["ButtonSwiss: listed as not yet ported but exported by both; remove it from NOT_YET_PORTED"]`. A web export missing from `COMPONENTS` → a gap.
- [ ] **Step 2:** Run `pnpm vitest run scripts`. Expected: FAIL.
- [ ] **Step 3:** Implement both checks. The CLI wrappers read files from `packages/tokens/src` and `packages/core/src` (boundaries). For parity, they read export names from each public package's `src/index.ts` by importing it through Vite SSR, or by resolving `export *` re-exports statically (builder's choice). They exit 1 on any finding.
- [ ] **Step 4:** Run `pnpm vitest run scripts && pnpm lint:boundaries`. Expected: PASS. `pnpm check:parity` exits 1 and lists only "missing from bauhaus-react-native" for the Buttons (native does not exist yet).
- [ ] **Step 5:** Commit with `feat(core): add core package, boundary lint and parity check`.

### Task 5: Web build bundles private packages

**Files:**
- Create: `packages/react/tsdown.config.ts`
- Modify: `packages/react/package.json` (`build` → `tsdown && node --experimental-strip-types scripts/write-theme-css.ts …`, the deps `@bauhaus/core`/`@bauhaus/tokens` as **devDependencies** `workspace:*`, `react-stately` + `@react-aria/*` hook packages in `dependencies`), `packages/react/vite.config.ts` (test-only config now), `packages/react/consumer-smoke/check.mjs`

**Interfaces:**
- Produces: `dist/index.js`, `dist/index.d.ts`, per-module files (unbundle mode, so the `"use client"` check still works), `dist/theme.css`.

- [ ] **Step 1: Add the failing smoke assertion** to `check.mjs`: walk `dist/**/*.{js,d.ts}`, and fail if any import/export specifier starts with `@bauhaus/`.
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react smoke` with the old Vite + `tsc` build. `lib/palette.ts` imports `@bauhaus/tokens` since Task 3. Expected: FAIL on the new assertion, because the `tsc`-emitted `dist/lib/palette.d.ts` references `@bauhaus/tokens`.
- [ ] **Step 3:** Configure tsdown: `unbundle: true`, `format: "esm"`, `dts: { resolve: [/^@bauhaus\//] }`, `noExternal: [/^@bauhaus\//]`, externals for react, react-dom, react/jsx-runtime, clsx, tailwind-merge, react-aria*, @react-aria/*, react-stately, @react-stately/*, @internationalized/*. Keep `"use client"` directives.
- [ ] **Step 4:** Run `pnpm --filter bauhaus-react smoke`. Expected: PASS, including the existing Tailwind class grep and the `"use client"` check.
- [ ] **Step 5:** Commit with `build(react): bundle private workspace packages with tsdown`.

### Task 6: Core Button types, `useButton` and recipes

**Files:**
- Create: `packages/core/src/recipe/types.ts`, `packages/core/src/color/mix.ts` (+ test), `packages/core/src/button/{types,use-button,recipe-playful,recipe-soft,recipe-swiss}.ts` (+ tests)

**Interfaces:**
- Produces:

  ```ts
  // recipe/types.ts
  export type BoxStyle = {
    layout?: "inlineCenter";                      // inline-flex items-center justify-center
    gap?: number;                                 // spacing units
    h?: number; px?: number;
    bg?: ColorToken | "transparent"; fg?: ColorToken;
    border?: { width: 1 | 2; color: ColorToken };
    radius?: "none" | "full" | "soft";
    font?: "display" | "body" | "grotesk" | "mono";
    weight?: "normal" | "bold" | "black";
    text?: "xs" | "sm" | "base" | "label11";
    uppercase?: boolean;
    tracking?: "normal" | "wide" | "label";
  };
  export type DarkenTone = SoftTone | "sand" | "paper";
  export type HoverStyle = { bg?: ColorToken; fg?: ColorToken } | { darken: DarkenTone };
  export type SlotRecipe = {
    box: BoxStyle;
    hover?: HoverStyle;       // web: hover:*, native: applied while pressed
    lift?: boolean;           // Playful hard-shadow lift + press
    motion?: "colors";        // web SWISS_MOTION / Soft transition string
    dim?: boolean;            // disabled visuals
    focusRing: boolean;
  };

  // color/mix.ts
  export function mixHex(a: string, b: string, weightA: number): string; // sRGB, Math.round per channel, lowercase #rrggbb
  export const DARKEN: Record<DarkenTone, { base: string; mixWith: string }>; // red mixes with paper, the rest with ink, 90%

  // button/types.ts — moved from the web skins, same names
  export type ButtonPlayfulVariant = "solid" | "outline" | "color"; // also ButtonSoftVariant, ButtonSwissVariant
  export type ButtonSize = "sm" | "md" | "lg";                      // web keeps the ButtonPlayfulSize etc. aliases
  export type ButtonOwnProps = { disabled?: boolean; href?: string; children: ReactNode };
  export type ButtonPlayfulOwnProps = ButtonOwnProps & { variant?: ButtonPlayfulVariant; color?: FillColor; size?: ButtonSize };
  export type ButtonSoftOwnProps   = ButtonOwnProps & { variant?: ButtonSoftVariant; tone?: SoftTone; size?: ButtonSize };
  export type ButtonSwissOwnProps  = ButtonOwnProps & { variant?: ButtonSwissVariant; size?: ButtonSize };

  // button/use-button.ts
  export function useButton(o: { disabled?: boolean; href?: string }): {
    kind: "button" | "link";
    isDisabled: boolean;
    guard<F extends (...args: never[]) => unknown>(handler?: F): F | undefined; // undefined when disabled
  };

  // button/recipe-*.ts — the look's rules, including what disabled removes
  export function buttonPlayfulRecipe(o: Required<Pick<ButtonPlayfulOwnProps,"variant"|"color"|"size">> & { disabled: boolean }): { root: SlotRecipe };
  export function buttonSoftRecipe(o: … tone … & { disabled: boolean }): { root: SlotRecipe };
  export function buttonSwissRecipe(o: … & { disabled: boolean }): { root: SlotRecipe };
  export const BUTTON_DEFAULTS: { playful: {variant:"solid", color:"yellow", size:"md"}; soft: {variant:"solid", tone:"blue", size:"md"}; swiss: {variant:"solid", size:"md"} };
  ```

- [ ] **Step 1: Write the failing tests:**
  - `mixHex("#ea4535", "#f4efe6", 0.9) === "#eb5647"`; `mixHex("#1f5fd8", "#111111", 0.9) === "#1e57c4"`.
  - `useButton({ href: "/x" }).kind === "link"`; `useButton({ disabled: true }).guard(fn) === undefined`; `useButton({}).guard(fn) === fn` (use `renderHook` from `@testing-library/react`).
  - Recipes encode the look rules that today live in class strings: Playful disabled → `lift` false and `dim` true; Playful enabled → `lift` true. Swiss disabled → no `hover`, `motion: "colors"` kept. Soft `color` + `tone: "red"` → `hover: { darken: "red" }`, **kept when disabled** (matches 0.7 web output; flagged for 0.9). Swiss `sm` → `radius: "full"`.
- [ ] **Step 2:** Run `pnpm --filter @bauhaus/core test`. Expected: FAIL.
- [ ] **Step 3:** Implement. The recipe values come from the current skin constants (`ButtonPlayful.tsx`, `ButtonSoft.tsx`, `ButtonSwiss.tsx`, `lib/styles.ts`). The Task 7 snapshot gate proves they're right.
- [ ] **Step 4:** Run the core tests and `pnpm lint:boundaries`. Expected: PASS.
- [ ] **Step 5:** Commit with `feat(core): add button hook, types and look recipes`.

### Task 7: Web adapter and refactored web Buttons

**Files:**
- Create: `packages/react/src/adapter/class-map.ts`, `packages/react/src/adapter/to-class-name.ts` (+ test)
- Modify: `packages/react/src/components/_base/Button/ButtonBase.tsx`, `playful/ButtonPlayful/ButtonPlayful.tsx`, `soft/ButtonSoft/ButtonSoft.tsx`, `swiss/ButtonSwiss/ButtonSwiss.tsx`

**Interfaces:**
- Consumes: Task 6 recipes, `useButton`, prop types; `FOCUS_RING`, `HOVER_LIFT`, `PRESS`, `SWISS_MOTION`, `SWISS_LABEL`, `SOFT_HOVER_CLASSES` from `lib/`.
- Produces: `toClassName(slot: SlotRecipe): string`. Every class comes from `class-map.ts` lookup tables whose values are **string literals only** (e.g. `BG: Record<ColorToken | "transparent", string> = { ink: "bg-bh-ink", … }`, `HOVER_BG: { charcoal: "hover:bg-bh-charcoal", … }`). There is no template-string class construction.
- Skins: `ButtonPlayful(props)` = defaults → `buttonPlayfulRecipe` → `toClassName` → `<ButtonBase classes={{ root }} …/>`. Public prop types keep their exact names and shapes (`AsButton | AsLink` built on `ButtonPlayfulOwnProps`). `ButtonBase` calls `useButton` and stays ≤ ~25 lines.

- [ ] **Step 1: Write the failing test** `to-class-name.test.ts`: the class-map literal check (read `class-map.ts` source and assert it has no `${`). `toClassName({ box: { bg: "ink" }, focusRing: true })` contains `bg-bh-ink` and every `FOCUS_RING` class.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Implement the adapter, then refactor `ButtonBase` and the three skins.
- [ ] **Step 4:** Run `pnpm --filter bauhaus-react test`. Expected: PASS, with the **Task 2 snapshot unchanged** (`vitest run` without `-u`) and all existing ButtonBase/skin tests green. Then run `pnpm --filter bauhaus-react smoke` and `pnpm site:build`. Expected: PASS.
- [ ] **Step 5:** Commit with `refactor(button): render web buttons from shared recipes`.

### Task 8: `bauhaus-react-native` scaffold and native adapter

**Files:**
- Create: `packages/react-native/package.json` (name `bauhaus-react-native`, version `0.8.0`, `type: module`. Peers: `react@^19`, `react-native`, `react-native-svg`, `react-native-reanimated`, `react-native-gesture-handler`. Deps: `react-stately`. DevDeps: `@bauhaus/*` `workspace:*`, `jest-expo`, `@testing-library/react-native`, `expo`), `jest.config.js` (preset `jest-expo`), `tsdown.config.ts` (same `noExternal`/`dts.resolve` rule as Task 5), `tsconfig.json`, `src/index.ts`
- Create: `src/adapter/style-map.ts`, `src/adapter/to-style.ts` (+ test)

**Interfaces:**
- Produces: `toStyle(slot: SlotRecipe, state: { pressed: boolean; reducedMotion: boolean }): { container: ViewStyle; label: TextStyle; shadow?: ViewStyle }`.
  - Spacing is `space(n)`. `radius.full` → 9999 and `soft` → 20. `text.*` maps to fontSize/lineHeight. Tracking em → `letterSpacing = em * fontSize`. `uppercase` → `textTransform`. `font` + `weight` → `fontFamily` from `font.*.native` (no `fontWeight` when a family is mapped).
  - `pressed && hover` applies the hover colours. `darken` uses `mixHex(DARKEN[t].base, DARKEN[t].mixWith, 0.9)`.
  - `pressed && lift` → `shadow` is an absolutely positioned ink view offset `shadow.hard` (4,4) behind the container. The container gets `transform: [{translateX:-2},{translateY:-2}]` unless `reducedMotion`.
  - `dim` → `opacity: 0.5`. `focusRing` is ignored (no focus ring on touch).

- [ ] **Step 1: Write the failing tests:**
  - `toStyle({ box: { h: 11, px: 6, radius: "full" }, focusRing: true }, rest)` → `{ height: 44, paddingHorizontal: 24, borderRadius: 9999 }`.
  - `text: "label11", tracking: "label"` → `letterSpacing` ≈ 1.1.
  - `hover: { darken: "blue" }`: pressed → `backgroundColor: "#1e57c4"`, not pressed → no override.
  - `lift`: pressed → `shadow` defined and translate present; pressed + `reducedMotion` → `shadow` defined, no `transform`.
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react-native test`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run the native tests and `pnpm --filter bauhaus-react-native typecheck`. Expected: PASS.
- [ ] **Step 5:** Commit with `feat(native): scaffold bauhaus-react-native and token style adapter`.

### Task 9: Native ButtonBase and the three look Buttons

**Files:**
- Create: `packages/react-native/src/components/_base/Button/ButtonBase.tsx` (+ test), `src/components/{playful/ButtonPlayful,soft/ButtonSoft,swiss/ButtonSwiss}/{Name.tsx,index.ts,Name.test.tsx}`
- Modify: `packages/react-native/src/index.ts`; `packages/core/src/manifest.ts` (remove the three Buttons from `NOT_YET_PORTED`)

**Interfaces:**
- Consumes: Task 6 + Task 8.
- Produces:
  - `ButtonPlayfulProps = ButtonPlayfulOwnProps & NativeButtonExtras`, and the same for Soft and Swiss.
  - `NativeButtonExtras = { onPress?: (e: GestureResponderEvent) => void; style?: StyleProp<ViewStyle>; testID?: string; accessibilityLabel?: string }`.
  - `index.ts` exports the same component and type names as web (`ButtonPlayful`, `ButtonPlayfulProps`, `ButtonPlayfulVariant`, `ButtonPlayfulSize`, …), plus `FillColor`, `SoftTone`, `HEX`, `SOFT_HEX`, `SWISS_HEX`, `TEXT_ON`, `SOFT_TONE_TEXT_ON`, `VERSION = "0.8.0"`.
- `ButtonBase` uses `Pressable` and gets `pressed` from its style callback. It uses `useReducedMotion` from Reanimated. `accessibilityRole` is `"link"` when `kind === "link"`, otherwise `"button"`. It sets `accessibilityState={{ disabled }}` and wraps string/number children in `<Text style={label}>`. `href` press → `Linking.openURL(href)` after `onPress`.

- [ ] **Step 1: Write the failing tests:**
  - `getByRole("button", { name: "Go" })` for `<ButtonSwiss>Go</ButtonSwiss>`. `href` gives role `link`.
  - Disabled: `accessibilityState.disabled === true`. Pressing it calls neither `onPress` nor `Linking.openURL` (mock `Linking`).
  - Enabled `href` press → `Linking.openURL("/x")` called once.
  - Mixed children: `<ButtonPlayful>Save <View testID="icon"/></ButtonPlayful>` renders without throwing, and `getByText("Save")` is inside a `Text`.
  - Playful pressed + reduce-motion (mock `useReducedMotion` → true): the shadow element renders and the container style has no `transform`.
  - The default props per look match `BUTTON_DEFAULTS` (Playful default renders the yellow `HEX.yellow` background).
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react-native test`. Expected: FAIL.
- [ ] **Step 3:** Implement the base (≤ ~25 lines) and the three skins (defaults → recipe → `toStyle` → base).
- [ ] **Step 4:** Run the native tests, `pnpm lint:boundaries` and `pnpm check:parity`. Expected: PASS. Parity reports nothing because the Buttons are exported by both and the rest are in `NOT_YET_PORTED`.
- [ ] **Step 5:** Commit with `feat(native): add Playful, Soft and Swiss buttons`.

### Task 10: Expo fixture app, Metro smoke, and monorepo CI

**Files:**
- Create: `apps/expo-smoke/` from `create-expo-app@latest --template blank-typescript`, with `bauhaus-react-native: workspace:*` and one screen rendering all three Buttons in every variant. Add `metro.config.js` only if the default config fails to resolve.
- Create: `.github/workflows/ci.yml`. It runs on pull_request and on push to `feat/**` and `main`, with pnpm 10 and Node 24: `pnpm install --frozen-lockfile`, `pnpm -r typecheck`, `pnpm -r test`, `pnpm lint:boundaries`, `pnpm check:parity`, `pnpm --filter bauhaus-react smoke`, `pnpm --filter bauhaus-react-native build`, `pnpm --filter expo-smoke exec expo export --platform android --platform ios`.
- Modify: `packages/react-native/package.json` (`exports` → `dist` with `types` and `import`, and a `react-native` condition pointing to the same files)

- [ ] **Step 1:** Build the native package, then run `pnpm --filter expo-smoke exec expo export --platform android --platform ios`. Expected: it succeeds and writes bundles to `apps/expo-smoke/dist`. If Metro fails to resolve the workspace package under pnpm's isolated layout, add `node-linker=hoisted` to `.npmrc`, re-run every earlier verification, and record the change in the commit body.
- [ ] **Step 2:** Assert the bundle uses built output: `grep -r "@bauhaus/" apps/expo-smoke/dist` returns nothing.
- [ ] **Step 3:** Run the full CI command list locally. Expected: all pass.
- [ ] **Step 4:** Manual check: run the fixture on one iOS simulator and one Android emulator. Press each button and confirm the Playful lift, the Swiss hover colours and the Soft darken. Note the result in the commit body.
- [ ] **Step 5:** Commit with `ci: add monorepo CI and Expo Metro smoke app`.

---

## Follow-up plans (one per family, in order)

Each one follows the same steps: characterization snapshot (web) → core types, hooks and recipes → web refactor (snapshot unchanged) → native components → remove the components from `NOT_YET_PORTED`. Plans 2–4 also move their family from `react-aria-components` to `react-stately` + `react-aria` hooks.

1. **Plan 2: Primitives and remaining simple controls.** IconButton, Tag, Chip, TextLink, Card, ProjectCard, StackCard, TopBar, Footer, BottomNav, and the 18 primitives.
2. **Plan 3: Forms.** Field parts, TextField, TextArea, Checkbox, Switch, RadioGroup, Select. RAC → react-stately/react-aria.
3. **Plan 4: Overlays and collections.** Modal, MenuOverlay, Toast (+ `toast` queue API), Tabs, DateStrip, Table, Carousel.
4. **Plan 5: Charts and decorations.** BarChart, LineChart, DonutChart, Sparkline, ChartFrame, AudioPlayer (UI-only on native), and Shape, Pattern, Ribbon, Stamp, SkewBar, KineticRule, ShapeMosaic, Composition through `react-native-svg`.
5. **Plan 6: Close-out.** `NOT_YET_PORTED` is empty, the Expo fixture covers every component, the simulator pass is done per look, the README covers native and font setup, and both packages are at `0.8.0`.
