# 0.8 — Monorepo refactor and React Native support

Date: 2026-12-03
Branch: `feat/0.8-react-native` (worktree `.claude/worktrees/feat-0.8-react-native`), based on `main` at 5a5f5e2 (0.7.0).

## Intent

The author is building a React Native app and wants to use Bauhaus in it. 0.8 ships Bauhaus to React Native as a second public npm package, `bauhaus-react-native`, with the same component API as `bauhaus-react`. This release is urgent: it comes before the 0.9 consistency work.

The library is already split into `_base` components (behaviour + markup) and per-look skins (Playful, Swiss, Soft) that pass Tailwind class strings. That split is the starting point, but it does not survive a second platform: class strings mean nothing to React Native, and 15 base components depend on `react-aria-components`, which is DOM-only.

## Goals

- Two public packages from one pnpm monorepo: `bauhaus-react` (web) and `bauhaus-react-native` (native).
- **Every component** ships on native: all looks (Playful, Swiss, Soft), decorations, primitives, charts, overlays, forms. Today's `src/index.ts` export surface is the parity target.
- Same API on both platforms: same component names, same props, same variant/tone/size values. Platform-specific props (e.g. `href`, DOM event props) are allowed only where the platform requires it and are listed per component.
- Shared code lives in private workspace packages that are **bundled into** each public package at build time. An app installs exactly one package (plus its peer deps).
- Behaviour lives in `use-*.ts` hooks. Base components only render and stay around 20 lines. Base components remain the shared skeleton each look skins.
- Variants are **token objects**, not class strings.
- `bauhaus-react` users see no breaking change in 0.8: same exports, same props, same `theme.css`, same visual output.

## Non-goals

- The 0.9 consistency work (`tone` rename, look fixes on `chore/0.9-consistency`). 0.8 mirrors today's `main` API, including Playful's `color` prop. The rename lands in 0.9 on both packages at once.
- A native Storybook or a native showcase site. The site stays web-only.
- React Native Web as a delivery path for the web package.
- New components or new looks.

## Anti-goals (would be a failure even if it works)

- Shared logic that is harder to change than two copies would be. **Maintainability beats reuse when they conflict.** A per-platform duplicate with a comment is better than a cross-platform abstraction nobody can read.
- Web accessibility regressing. Today's keyboard and screen-reader behaviour (from react-aria) must hold.
- Web visual regressions or a changed `theme.css` override contract (`--color-bh-*` etc.).
- An app having to install a private `@bauhaus/*` package.

## Constraints

- Web peer deps stay: `react@^19`, `react-dom@^19`, `tailwindcss@^4`.
- Tailwind v4 generates CSS by scanning source for literal class names, so web class output must stay **static string literals** in shipped code (current rule in `lib/fields.ts`: "Static literals only").
- Hover, `focus-visible`, `data-[...]` state selectors and `motion-safe` exist only on web (~90 such selectors in `src/lib`). Native expresses state through props/style functions (e.g. `Pressable`'s `pressed`), and has no hover.
- Charts, shapes and decorations are SVG; native needs `react-native-svg`.
- Native overlays (Modal, MenuOverlay, Toast) have no DOM portal.
- TS 7 in repo; `typescript5` alias is used for the compiler API (props extraction).

## Approaches considered

**Replacing `react-aria-components` (behaviour):**

- **A. react-stately shared, accessibility wiring per platform — chosen.** `react-stately` has no DOM code and runs on React Native. It covers state for select/listbox, tabs, radio group, toggle/checkbox/switch, overlay triggers and the toast queue. Shared `use-*.ts` hooks wrap it. A thin per-platform adapter wires it: web via `react-aria` hooks (`useButton`, `useSelect`, …) so web keeps today's a11y; native via `accessibilityRole` / `accessibilityState` / `accessibilityActions`. Trade-off: one more dependency and ~15 small per-platform adapters, but selection, focus order and queue logic stay maintained upstream.
- B. Hand-written hooks, no Adobe libraries. Dropped: rebuilds typeahead, listbox keyboard, focus trap and toast timers by hand; likely web a11y loss; against "maintainability wins".
- C. A cross-platform kit (gluestack, Tamagui, rn-primitives). Dropped: imposes its own API and styling model, fights the token objects and the same-API goal.

**Variants (styling):** chosen by the author: rewrite as token objects. Rejected alternative: keep Tailwind class strings and run a Tailwind runtime on native (NativeWind/Uniwind) — couples native to a styling runtime and a Tailwind version.

## Decided shape

### Packages

```
packages/
  tokens/          private  @bauhaus/tokens     colour, font, radius, shadow, spacing, motion values as TS objects
  core/            private  @bauhaus/core       types, variant recipes (token objects), use-*.ts hooks, pure lib (chart math, time, palette rules)
  react/           public   bauhaus-react       web adapters, base components, look skins, theme.css
  react-native/    public   bauhaus-react-native native adapters, base components, look skins
site/                       stays web-only, consumes bauhaus-react from the workspace
```

- Private packages are bundled into the public ones (not listed as dependencies). Third-party deps (`react-stately`, `react-aria`, `@internationalized/date`, `react-native-svg`, `clsx`, `tailwind-merge`) stay external and are declared in each public package's `dependencies`/`peerDependencies`.
- `theme.css` is generated from `@bauhaus/tokens` so token values have one source of truth. The CSS variable names and the override contract do not change.

### Layers per component

```
core/  use-select.ts            behaviour: react-stately state + derived values, platform-neutral
core/  select.recipe.ts         variant recipe per look: token references, no classes, no styles
react/ SelectBase.tsx           ~20 lines: calls hook + web a11y adapter, renders slots
react/ SelectSoft.tsx           applies the Soft recipe through the web token→class map
react-native/ SelectBase.tsx    ~20 lines: calls hook + native a11y adapter, renders slots
react-native/ SelectSoft.tsx    applies the Soft recipe through the native token→style map
```

- **Recipes** describe each slot as token references, e.g. `{ bg: "charcoal", fg: "paper", radius: "full", h: 11, px: 6, font: "display" }`, with optional state keys (`pressed`, `disabled`, `focused`, `invalid`, `selected`, `hovered`).
- **Web adapter** maps recipes to literal Tailwind classes via a static lookup table (every class appears as a literal somewhere in shipped code, so Tailwind's scanner still sees it). State keys map to the existing `data-[...]`, `hover:`, `focus-visible:` and `motion-safe:` variants.
- **Native adapter** maps recipes to `StyleSheet` values; state keys map to `Pressable` / hook state. `hovered` is ignored on native.
- Base components accept a resolved slot object (`classes` on web, `styles` on native), as `ButtonBase` already does with `classes`.

### Lint and CI guards

- Lint boundary: files in `packages/tokens` and `packages/core` import neither `react-dom` nor `react-native` (nor `react-aria`, nor DOM globals).
- CI parity check: every component in core's component manifest is exported by both public packages, or is listed in an explicit `web-only` manifest with a reason. With "all components" as the goal, that list starts empty; anything added needs a reason.
- Existing web tests, smoke checks (`consumer-smoke/`) and the Storybook a11y check keep passing.

## Platform-native behaviour (decided by the author)

Same API, platform-native behaviour. A component's props and variants are identical on both platforms, but its native implementation may differ where the platform has no equivalent:

- **AudioPlayer:** on native it is UI only (play/pause, scrubber, time). The app supplies playback through callbacks or props, so there is no audio-engine dependency. Any prop this needs is added to both platforms so the APIs stay identical.
- **Table:** on native it is a scrollable grid with row/cell accessibility roles, not HTML table semantics. Sorting behaviour is shared through the hook.
- **Pattern, Ribbon, Stamp and other CSS-drawn decorations:** on native they are redrawn with `react-native-svg`. Same look, different construction.
- **Overlays (Modal, MenuOverlay, Toast):** on native they use RN `Modal` or an app-root host instead of DOM portals.

Parity is judged by the props and by the look in each look's rules, not by identical internals.

## Calls made by the assistant (author to check)

- **Native target:** Expo first (the author's app, not yet built, will use Expo). Floor = the current Expo SDK when work starts, New Architecture only. Peer deps are limited to libraries bundled in Expo Go: `react-native-svg`, `react-native-reanimated`, `react-native-gesture-handler`. Bare React Native works if those peers are installed. No `expo-*` runtime imports in the library.
- **Fonts:** the library does not load fonts. It references fixed family names (Outfit, Inter, Inter Tight) and the docs show the `expo-font` / `useFonts` setup in the app.
- **Native accessibility bar:** every interactive component exposes `accessibilityRole`, label, and state (`disabled`, `selected`, `checked`, `expanded`). It works with VoiceOver and TalkBack, and respects reduce-motion (Reanimated `useReducedMotion`) where web uses `motion-safe`. Verified by `@testing-library/react-native` role queries plus a manual pass on one iOS and one Android simulator per look before release.

- **Web acceptance gate:** before migrating a component, add a characterization test that snapshots its resolved class strings per look/variant/state. The refactored web component must produce the same set of classes. Existing tests, `consumer-smoke`, and the Storybook a11y check also have to stay green. No pixel-diff tooling.
- **RAC → react-aria hooks on web:** DOM structure and generated ids may change. The bar is identical roles, names, states and keyboard behaviour, not identical markup.
- **Site props extraction** reads only `bauhaus-react`'s public types. Its path is updated for `packages/react`.
- **Versioning:** both public packages version in lockstep (both `0.8.0`). The GitHub Pages workflow is updated for the new paths.

## Delivery (decided by the author)

- 0.8 lands as one branch (`feat/0.8-react-native`) and merges once every component exists in both packages. There are no staged releases and no pre-releases.
- Nothing is published to npm in 0.8, for either package. The first publish is 1.0. "Public package" in this doc means the package shape apps will install, not that it is published now. Publishing plumbing stays in the 1.0 scope.
- The author's Expo app consumes `bauhaus-react-native` from the workspace or a local link until 1.0. The native package must therefore resolve correctly through Metro from a local path, which a smoke check covers (an Expo fixture app inside the monorepo, analogous to `consumer-smoke/`).
- Inside the branch, work can still be split into commits/PRs into the branch for reviewability. The builder decides how.

## Left to the builder

- Monorepo tooling details (pnpm workspaces is given; task runner optional).
- Build tool per package (Vite lib mode for web as today; native via `react-native-builder-bob` or tsup — pick one, ship ESM + types).
- Native test runner and setup (`@testing-library/react-native` on Jest or Vitest).
- Exact token naming inside `@bauhaus/tokens`, as long as CSS variable names stay.
- Migration order of components, and how to slice the work into reviewable PRs.
