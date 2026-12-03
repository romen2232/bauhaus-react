# 0.8 Plan 4 — Overlays and collections

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port seven families to `bauhaus-react-native`: Tabs, DateStrip, Carousel, Modal, MenuOverlay, ToastRegion and Table (21 skins). Move their web bases off `react-aria-components` onto `react-stately` state plus `react-aria` hooks. Web classes, roles, names, states and keyboard behaviour must not change.

**Architecture:**
- **Core:** behaviour goes into core hooks built on `react-stately`: `useTabListState`, `useRadioGroupState` (reusing Plan 3's `useRadioGroup`), `useOverlayTriggerState`, `ToastQueue`/`useToastQueue`, and `useControlledState` for Carousel and table sort.
- **Toast queue:** the module-level queue (`toast`, `createToastQueue`) moves to core. It is built on `react-stately`'s DOM-free `ToastQueue` (public path `react-stately`, verified in 3.52.0). Both public packages re-export it, so `toast()` can still be called from outside React.
- **Recipes:** they grow a small set of new fields: max width, wrap, text alignment, tabular numbers, colour alpha, large hard shadow, and the positional states `odd` / `last`. Motion stays out of recipes. Web keeps its `motion-safe:` literals. Native reads a per-look `OVERLAY_MOTION` data table from core and runs it with Reanimated.
- **Native overlays:** Modal and MenuOverlay share one internal native overlay built on RN `Modal`. Toast has no `Modal`. It renders in an absolutely positioned layer that the app mounts at its root.

**Tech Stack:** As Plans 1–3: RN 0.88.1, Expo SDK 58, Reanimated 4.7.1, `react-stately` 3.52.0 and `react-aria` 3.53.1 (both pinned exactly). Adds `@internationalized/date@^3.12.4` to `packages/core` and to `packages/react-native` `dependencies` (DateStrip).

**Spec:** `docs/superpowers/specs/2026-12-03-react-native-0-8-design.md`
**Previous plans:** Plans 1–3 are done. Their Global Constraints still apply.

## Global Constraints

- Everything in Plans 1–3's Global Constraints, unchanged. Web output is frozen: `vitest run` without `-u` is the gate. This covers all four characterization snapshots.
- **The behaviour bar is the existing web tests** for these families: `_base/{Tabs,DateStrip,Carousel,Modal,MenuOverlay,Toast,Table}/*.test.tsx`, `lib/toast.test.ts`, `Table/sortRows.test.ts`, the skin tests, and `overlayLookRules.test.tsx`. They must pass unchanged.
  - An assertion may be edited only if it pins RAC-generated markup (ids, wrapper elements, RAC-only `data-*`) rather than a role, name, state or key behaviour.
  - List each such edit in the commit body.
  - Tests that *move* to core (`toast.test.ts`, `sortRows.test.ts`) move verbatim apart from import paths.
- After this plan, the only file in `packages/react/src` that imports `react-aria-components` is `_base/AudioPlayer/AudioPlayerBase.tsx`. That is Plan 5's job. `react-aria-components` stays a dependency until then.
- **Public web API is unchanged**, every prop and helper as today:
  - Prop types: `ModalBaseProps`, `MenuOverlayBaseProps`, `ToastBaseProps`, `TabsBaseProps`, `DateStripBaseProps`, `TableSkinProps<T>`, `CarouselBaseProps`.
  - Helpers and types: `toast`, `createToastQueue`, `ToastOptions`, `ToastQueueHandle`, `TableColumn`, `TableSortDescriptor`, `SortValue`, `MenuLink`, `TabItem`, `ModalSize`, `ModalRenderApi`.
  - Skin props are identical across looks in all seven families.
- **Native accepts the same props**, with these platform substitutions:
  - `className` → `style`.
  - `ref` → a ref to the root `View`. For MenuOverlay it is the trigger `Pressable`.
  - DOM-only props are accepted with no effect. Each one is listed in its task.
- Native extras on every component: `style?`, `testID?`. Overlays add `panelStyle?`. ToastRegion adds `insets?: { top?: number; bottom?: number }` (default `{ top: 0, bottom: 0 }`). The app passes safe-area values, so the library takes no safe-area dependency.
- **Reduce motion:** every native enter/exit animation reads `useReducedMotion()` from Reanimated. When it is on, the change is instant (durations are 0). The paged scroll uses `animated: false`.
- **Native has no hover and no hardware-key contract.** `data-[hovered]` visuals map to the pressed state (Plan 1 rule). Arrow-key and Tab behaviour is web-only and is not tested on native.
- Commits use conventional commits with no AI attribution lines.

## Review Focus

1. **Toast timers when the user cannot see them:** with a screen reader on (`AccessibilityInfo.isScreenReaderEnabled()` resolves `true`), native timers stay paused, the same way web pauses on focus inside the region (WCAG 2.2.1). While a finger is held on a toast, all timers pause, and they resume on release → Task 8 test.
2. **Toast before any region mounts:** `toast({ title: "Early" })` called at module load, before the `ToastRegion` mounts, must appear once the region mounts and still close after 5000 ms. With no region mounted at all, it must not throw → Task 8 test.
3. **Android back / Escape on non-dismissable dialogs:** web closes on Escape even with `isDismissable={false}` and even for `role="alertdialog"`, but a scrim press never closes an alertdialog. On native, `onRequestClose` must therefore call `onOpenChange(false)` in every case, and a scrim press must be ignored for `alertdialog` and for `isDismissable={false}` → Task 6 test.
4. **Out-of-range indexes and keys:**
   - `CarouselSoft index={9}` with 3 slides shows slide 3 of 3, with Next disabled.
   - Removing children below the current index clamps it.
   - `TabsSoft selectedKey="zz"` falls back to the first enabled tab, as `useTabListState` does on web.
   - `DateStrip value` outside the strip selects no day and does not crash.
   → Task 3, Task 4 and Task 5 tests.
5. **Degenerate tables:** on native, `rows=[]` keeps the header row and shows `emptyState`. `columns=[]` renders without crashing. A `sortDescriptor` naming an unknown column keeps the input order. Rows with missing sort values sort last in both directions, which is the web `sortRows` rule → Task 9 test.

---

## File structure (end of plan)

```
packages/core/src/recipe/types.ts                         + maxW, wrap, textAlign, tabular, alpha, shadow "hardLg", PositionState
packages/core/src/overlay/{types,use-overlay,motion}.ts   open state + OVERLAY_MOTION per look
packages/core/src/{tabs,date-strip,carousel,modal,menu-overlay,toast,table}/{types,use-*,recipe-playful,recipe-soft,recipe-swiss}.ts
packages/core/src/toast/queue.ts (+ queue.test.ts, moved from web lib/toast.test.ts)
packages/core/src/table/sort-rows.ts (+ test, moved from web _base/Table)
packages/react/src/components/overlayCollectionClasses.characterization.test.tsx (+ __snapshots__)
packages/react/src/lib/{toast,overlays,table}.ts          toast.ts → re-export from core; overlays.ts/table.ts keep web-only literals only
packages/react-native/src/lib/use-exit-presence.ts
packages/react-native/src/components/_base/Overlay/{NativeOverlay,index}.tsx   internal, shared by Modal + MenuOverlay
packages/react-native/src/components/_base/{Tabs,DateStrip,Carousel,Modal,MenuOverlay,Toast,Table}/
packages/react-native/src/components/{playful,soft,swiss}/<Family><Look>/    ×21
apps/expo-smoke/screens/{OverlaysScreen,CollectionsScreen}.tsx
```

---

### Task 1: Characterization snapshots for the seven families

This task is written and committed **before** any code for these families changes.

**Files:**
- Create: `packages/react/src/components/overlayCollectionClasses.characterization.test.tsx`

**Interfaces:**
- Consumes: `classTree(root: Element)` from `packages/react/src/test/class-snapshot.ts`.

- [ ] **Step 1: Write the test.** Snapshot `classTree(document.body)` so that portaled overlays are included. Write one case per `"<Component> <combination>"` for each look:
  - Tabs: 3 items (the 2nd disabled), default; `defaultSelectedKey` set to the 3rd item.
  - DateStrip: `start=2026-12-28`, `days=7`, `value` on day 2, and `minValue` that disables day 1.
  - Carousel: 3 slides at index 0, 1 and 2; 1 slide.
  - Modal: open (`defaultOpen`) at each `size`; with a footer; `role="alertdialog"`.
  - MenuOverlay: closed; open with 3 links (2nd `current`) and `secondary`.
  - ToastRegion: each `placement`, each with one toast carrying title + description + action. Use a fresh `createToastQueue()` per case. Playful also gets 9 `color` cases and Soft 4 `tone` cases.
  - Table: 3 columns (one `align="end"`, one sortable) × 3 rows; sorted ascending; `onRowAction` set; `rows=[]` with `emptyState`.
- [ ] **Step 2:** Run `pnpm --filter bauhaus-react test characterization`. Expected: PASS, the new snapshot is written, and the three earlier snapshots are unchanged.
- [ ] **Step 3:** Commit with `test: pin web classes for overlays and collections`.

### Task 2: Recipe vocabulary, overlay core and the native overlay

**Files:**
- Modify:
  - `packages/core/src/recipe/types.ts`
  - `packages/react/src/adapter/{class-map,to-class-name}.ts` (+ test)
  - `packages/react-native/src/adapter/{to-style,style-map}.ts` (+ test)
  - `packages/core/package.json` and `packages/react-native/package.json`: add `@internationalized/date`
- Create:
  - `packages/core/src/overlay/{types,use-overlay,motion}.ts` (+ tests)
  - `packages/react-native/src/lib/use-exit-presence.ts` (+ test)
  - `packages/react-native/src/components/_base/Overlay/{NativeOverlay,index}.tsx` (+ test)

**Interfaces:**
- Produces:

  ```ts
  // core/recipe/types.ts — additions
  BoxStyle += {
    maxW?: "sm" | "lg" | "2xl";            // web max-w-*; native 384 / 512 / 672 px
    wrap?: true;                           // flex-wrap
    textAlign?: "start" | "center" | "end";
    tabular?: true;                        // tabular-nums / fontVariant
    alpha?: 40 | 50 | 60 | 80;             // applies to bg: bg-bh-ink/60; native rgba
  };
  SlotRecipe.shadow?: "hard" | "hardLg";
  export type PositionState = "odd" | "last";
  SlotRecipe.at?: Partial<Record<PositionState, StateStyle>>;   // web odd:/last:, native via SlotState
  SlotState += { odd?: boolean; last?: boolean };                // native adapter

  // core/overlay
  export type OverlayStateProps = { isOpen?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void };
  export function useOverlay(p: OverlayStateProps): { isOpen: boolean; open(): void; close(): void; toggle(): void };  // wraps useOverlayTriggerState
  export type OverlayMotion = { durationMs: number; fromY: number; fade: true };
  export const OVERLAY_MOTION: Record<"playful" | "soft" | "swiss", OverlayMotion>;
  // playful { 150, -12 }, soft { 200, 8 }, swiss { 200, 0 }  (values from today's motion-safe literals; Swiss wipe → fade, see Calls)

  // native
  export function useExitPresence(isOpen: boolean, durationMs: number): { mounted: boolean; closing: boolean };
  // mounted stays true for durationMs after isOpen → false; durationMs 0 → unmounts in the same render
  NativeOverlay({ isOpen, onRequestClose, onScrimPress?, motion, reducedMotion, scrimStyle, panelStyle, fullScreen?, accessibilityLabel, children }): JSX.Element | null;
  // RN <Modal transparent animationType="none" statusBarTranslucent visible={mounted}>, scrim Pressable (hidden from a11y),
  // panel Animated.View with accessibilityViewIsModal, opacity/translateY from motion (0 duration when reducedMotion)
  ```

- [ ] **Step 1: Write the failing tests:**
  - `to-class-name.test.ts`:
    - `{ box: { bg: "ink", alpha: 60 } }` → `bg-bh-ink/60`.
    - `maxW: "2xl"` → `max-w-2xl`.
    - `wrap` → `flex-wrap`.
    - `textAlign: "end", tabular` → `text-end tabular-nums`.
    - `shadow: "hardLg"` → `shadow-bh-hard-lg`.
    - `at: { odd: { bg: "paper", alpha: 50 } }` → `odd:bg-bh-paper/50`.
    - `at: { last: { border: { width: 0 } } }` → `last:border-b-0`. (If `width: 0` is not in the border type, add it for `at` only.)
    - The "no `${` in class-map.ts" check still passes.
  - `to-style.test.ts`:
    - `alpha: 60` on `ink` → `rgba(...,0.6)` from `hexOf("ink")`.
    - `maxW: "sm"` → `maxWidth: 384`.
    - `tabular` → `fontVariant: ["tabular-nums"]`.
    - `at.odd` is applied only with `state.odd`.
    - `shadow: "hardLg"` uses a 2 × `LIFT_PX` offset.
  - `use-overlay.test.ts`:
    - Uncontrolled: `defaultOpen` and `close()` → closed, and `onOpenChange(false)` fires.
    - Controlled: `isOpen: true` and `close()` → still open, and `onOpenChange(false)` fires.
  - `use-exit-presence.test.ts`:
    - With fake timers, after close `mounted` stays true for `durationMs`, then becomes false.
    - `durationMs = 0` → false at once.
  - `NativeOverlay.test.tsx`:
    - Hidden when closed.
    - A scrim press calls `onScrimPress` and does not call `onRequestClose`.
    - `onRequestClose` is forwarded to the RN `Modal`.
    - The panel has `accessibilityViewIsModal` and the label.
    - With `useReducedMotion` mocked to `true`, unmount is immediate.
- [ ] **Step 2:** Run `pnpm --filter @bauhaus/core test && pnpm --filter bauhaus-react test adapter && pnpm --filter bauhaus-react-native test`. Expected: FAIL on the new cases.
- [ ] **Step 3: Implement.** Add class-map literal rows only for the values Tasks 3–9 need (Plan 3 rule). The listed values cover today's `lib/overlays.ts` and `lib/table.ts`.
- [ ] **Step 4:** Run every test in all four packages, then `pnpm lint:boundaries && pnpm lint:pins`. Expected: PASS, and all four snapshots are unchanged.
- [ ] **Step 5:** Commit with `feat(core): add overlay state, motion data and recipe fields for overlays and tables`.

---

**Family tasks (3–9) follow Plan 3's family steps:**

1. Core types and recipes.
2. Web skins on `toClassName`.
3. Web base swap.
4. Native base and three skins.
5. `PORTED` + `manifest.test.ts` family list.
6. Commit.

On top of those steps:

- **Web base swap:** the base drops RAC for the hooks listed in the task. It sets every `data-*` attribute that today's class literals select (`data-selected`, `data-disabled`, `data-hovered`, `data-focus-visible`, `data-entering`, `data-exiting`, `data-pressed`), on the **same elements** RAC set them on.
  - Use `useFocusRing` for focus and `useHover` for hover.
  - Overlay enter/exit uses `useEnterAnimation` / `useExitAnimation` from `react-aria/private/utils/animation`, exactly as `SelectBase.tsx:19` does.
- **Web-only literals** stay appended with `cn(toClassName(r.slot), LITERAL)` and a one-line reason: `motion-safe:*` motion, `*_RAC_FOCUS` / `BODY_FOCUS` / toast rings, `cursor-pointer`, `fixed inset-0 z-50`, `end-0` placement, `overflow-x-auto`, `border-collapse`, `sr-only`, `aria-[current=page]:*`.
- **Move the look rules:** move the assertions in `overlayLookRules.test.tsx` for this family into core `look-rules.test.ts` (`RECIPES` table) in the same commit. Delete each one from the old file only in that commit.
- **Run the family's web base test file unchanged** before committing (Global Constraints).

### Task 3: Tabs

**Interfaces:**
- Produces (core):
  - `TabItem = { id: string; title: ReactNode; content: ReactNode; disabled?: boolean }`.
  - `TabsOwnProps = { label: string; items: TabItem[]; selectedKey?: string; defaultSelectedKey?: string; onSelectionChange?: (key: string) => void }`.
  - `useTabs(p)` wraps `useTabListState` with an `Item` collection and `disabledKeys`. It returns `{ state, selectedItem }`.
  - Recipes return `Recipe<"root" | "list" | "tab" | "panel">`. `tab` uses `on.selected` / `on.disabled`. `list` uses `wrap`.
- Web: `useTabList`, `useTab` per item, `useTabPanel`.
- Native:
  - The list is a `View` with `accessibilityRole="tablist"` and `accessibilityLabel={label}`. It wraps like web.
  - Each tab is a `Pressable` with `accessibilityRole="tab"` and `accessibilityState={{ selected, disabled }}`.
  - Only the selected panel renders, inside a `View` with `accessibilityLabel` = the tab's title when that title is a string.

- [ ] Core tests:
  - Playful tab `on.selected` → `bg: "ink"`, `fg: "paper"`, `radius: "full"`.
  - **Review Focus 4:** `selectedKey="zz"` → `selectedItem.key` is the first enabled id.
  - `disabledKeys` contains the disabled ids.
- [ ] Native tests:
  - `getByRole("tablist", { name: "Sections" })`.
  - Pressing tab 3 → `onSelectionChange("c")`, and only panel 3 is rendered.
  - Pressing the disabled tab changes nothing and it exposes `disabled: true`.
  - Controlled `selectedKey` ignores presses until the parent changes it.
- [ ] Commit with `feat(native): add Tabs; move web tabs to react-aria hooks`.

### Task 4: DateStrip

**Interfaces:**
- Produces (core):
  - `DateStripOwnProps = { label: string; start: CalendarDate; days?: number /* 7 */; value?: CalendarDate | null; defaultValue?: CalendarDate; onChange?: (d: CalendarDate) => void; minValue?: CalendarDate; maxValue?: CalendarDate; locale?: string /* "en-US" */ }`.
  - `stripDays(p: { start; days; minValue?; maxValue?; locale }): { iso: string; date: CalendarDate; weekday: string; day: string; fullLabel: string; isDisabled: boolean }[]`. It moves the `DateFormatter` logic out of `DateStripBase.tsx` unchanged, including `timeZone: "UTC"`.
  - `useDateStrip(p)` = `stripDays` + Plan 3's core `useRadioGroup` over ISO strings. `onChange` receives `parseDate(iso)`.
  - Recipes return `Recipe<"root" | "day" | "weekday" | "number">`. `day` uses `on.selected` / `on.disabled` and `hover` (pressed on native).
- Web: `useRadioGroup` + `useRadio` from `react-aria` (orientation horizontal). Arrow keys skip disabled days, as today.
- Native:
  - The root is a horizontal `ScrollView` (`showsHorizontalScrollIndicator={false}`). Its inner `View` has `accessibilityRole="radiogroup"` and `accessibilityLabel={label}`.
  - Each day is a `Pressable` with `accessibilityRole="radio"`, `accessibilityLabel={fullLabel}` and `accessibilityState={{ checked, disabled }}`. Its two `Text`s are hidden from accessibility.

- [ ] Core tests (move the relevant assertions from `DateStripBase.test.tsx` into `stripDays`, but keep the web test unchanged too):
  - `start=2026-12-29`, 7 days → ISOs cross into `2027-01-0x`.
  - `minValue` disables earlier days.
  - `locale="fr-FR"` → weekday `"lun."` for a Monday.
  - `days=0` → `[]`.
- [ ] Native tests:
  - 7 radios inside `getByRole("radiogroup", { name: "Delivery day" })`.
  - Pressing day 3 → `onChange` receives a `CalendarDate` equal to `start.add({ days: 2 })`.
  - A disabled day ignores presses.
  - **Review Focus 4:** `value` = `start.add({ days: 30 })` → no radio is `checked`, and there is no crash.
- [ ] Commit with `feat(native): add DateStrip; move web date strip to react-aria hooks`.

### Task 5: Carousel

No RAC today, so there is no web base swap. The web skin moves onto recipes, and the web base keeps its hand-written state, which now comes from core.

**Interfaces:**
- Produces (core):
  - `CarouselOwnProps = { label: string; children: ReactNode; index?: number; defaultIndex?: number /* 0 */; onIndexChange?: (i: number) => void }`.
  - `useCarousel({ count, index, defaultIndex, onIndexChange })` returns `{ index, canPrev, canNext, prev(), next(), go(i) }`. It wraps `useControlledState`, and the returned `index` is always clamped to `0..max(count-1, 0)`.
  - `CAROUSEL_GLYPH = { prev: "←", next: "→" }`.
  - `carouselStatus(i, n) => "Slide ${i+1} of ${n}"`, which today's web live region already uses.
  - Recipes return `Recipe<"root" | "viewport" | "track" | "slide" | "controls" | "pager">`.
- Each skin still supplies its arrow button: Playful `IconButtonPlayful variant="outline"`, Soft `IconButtonSoft`, Swiss `IconButtonSwiss variant="outline"`. On native these are the Plan 2 native IconButtons.
- Native:
  - The viewport is a horizontal `ScrollView` with `pagingEnabled`. Slide width comes from the viewport's `onLayout`.
  - Index changes from props or buttons call `scrollTo({ x: i * w, animated: !reducedMotion })`. `onMomentumScrollEnd` → `go(round(x / w))`.
  - Off-screen slides get `accessibilityElementsHidden` + `importantForAccessibility="no-hide-descendants"`.
  - The root has `accessibilityLabel={label}`.
  - After a button press (not after a prop change, as on web), call `AccessibilityInfo.announceForAccessibility(carouselStatus(...))`.
  - The pager reuses the native `IndexCounter` and `ProgressRule`.
  - Swipe exists only on native (see Calls).

- [ ] Core tests:
  - **Review Focus 4:** `index: 9, count: 3` → `index === 2`, `canNext === false`.
  - `count` dropping from 5 to 2 at index 4 → `index === 1`.
  - `count: 1` → both `can*` false.
  - `count: 0` → `index === 0`, no throw.
- [ ] Native tests:
  - Pressing Next → `onIndexChange(1)`, and `announceForAccessibility` is called with `"Slide 2 of 3"`.
  - Prev is disabled at 0.
  - A momentum-scroll event with `x = 2w` → `onIndexChange(2)`.
  - Slides 1 and 3 are hidden from accessibility while slide 2 shows.
  - A prop change to `index` does not announce.
- [ ] Commit with `feat(native): add Carousel; move carousel state and classes to core`.

### Task 6: Modal

**Interfaces:**
- Produces (core):
  - `ModalSize = "sm" | "md" | "lg"`, `MODAL_MAX_W: Record<ModalSize, "sm" | "lg" | "2xl">` (`{ sm: "sm", md: "lg", lg: "2xl" }`, today's mapping).
  - `ModalRenderApi = { close(): void }`, `ModalSlot = ReactNode | ((api: ModalRenderApi) => ReactNode)`.
  - `ModalOwnProps = OverlayStateProps & { title: string; children: ModalSlot; footer?: ModalSlot; trigger?: ReactElement; isDismissable?: boolean /* true */; role?: "dialog" | "alertdialog"; "aria-describedby"?: string; size?: ModalSize /* "md" */ }`.
  - `renderSlot(slot, api)`.
  - `scrimCloses(role, isDismissable): boolean` (false for `alertdialog`).
  - Recipes return `Recipe<"scrim" | "panel" | "header" | "title" | "body" | "footer">`. These come from `MODAL_CLASSES`, minus the motion literals. Playful panel `shadow: "hardLg"`. Scrim `alpha` 60 / 60 / 40.
- Web:
  - `useOverlayTrigger` + `useModalOverlay` + `useDialog` inside `Overlay`, with `isKeyboardDismissDisabled={false}` (Escape always closes).
  - `isDismissable` is passed as `scrimCloses(...)`.
  - The trigger: clone the element with `useOverlayTrigger`'s `triggerProps` merged through `usePress`, and keep `isTriggerDisabled`.
  - **Verify first** that `Overlay` contains Tab and restores focus in 3.53.1. If it does not, wrap the panel in `FocusScope contain restoreFocus autoFocus`. Record which one was used in the commit body.
  - The body keeps `tabIndex=0` and `BODY_FOCUS`.
- Native:
  - `NativeOverlay` with `onRequestClose={close}` (Android back = Escape, every role) and `onScrimPress={scrimCloses(...) ? close : undefined}`.
  - The panel `maxWidth` comes from `maxW`, and the body is a `ScrollView`.
  - The title `Text` has `accessibilityRole="header"`, and the panel's `accessibilityLabel` is `title`.
  - `aria-describedby` is accepted with no effect (see Global Constraints).
  - The trigger is cloned with `onPress={open}`. A trigger whose props include `isDisabled` or `disabled` does not open.
  - On close, focus returns to the trigger with `AccessibilityInfo.setAccessibilityFocus` on the trigger's node.

- [ ] Core tests:
  - `scrimCloses("alertdialog", true) === false`.
  - Swiss panel has a top border only and no radius.
  - Soft panel has `radius: "soft"` and no border.
- [ ] Native tests:
  - Pressing the trigger opens a panel labelled with the title.
  - **Review Focus 3:** with `role="alertdialog"`, and separately with `isDismissable={false}`, a scrim press leaves it open, and `onRequestClose` closes it with `onOpenChange(false)`.
  - Controlled `isOpen` stays open after `onRequestClose` until the parent flips it.
  - A render-function footer's `close()` closes it.
  - A disabled trigger does not open it.
  - `size="lg"` → panel `maxWidth: 672`.
- [ ] Commit with `feat(native): add Modal; move web modal to react-aria hooks`.

### Task 7: MenuOverlay

**Interfaces:**
- Produces (core):
  - `MenuLink = { href: string; label: string; current?: boolean }`.
  - `MenuOverlayOwnProps = OverlayStateProps & { triggerLabel: string; title: string; links: MenuLink[]; secondary?: ReactNode }`.
  - `MENU_CLOSE_LABEL = "Close menu"`.
  - Recipes return `Recipe<"trigger" | "overlay" | "header" | "close" | "list" | "link" | "secondary">`. They come from each skin's inline classes. `link` uses `current` (Plan 2 `CurrentStyle`) and `hover`.
- Web: the same hooks as Task 6 (`useOverlayTrigger`, `useModalOverlay`, `useDialog`, `Overlay`) and `useButton` for the trigger and close. Any link click calls `close`. `aria-[current=page]:*` stays as web-only literals.
- Native:
  - `NativeOverlay fullScreen` with `onRequestClose={close}` and no scrim.
  - The trigger is a `Pressable` with `accessibilityRole="button"` and `accessibilityLabel={triggerLabel}`.
  - Links are `Pressable`s with `accessibilityRole="link"` and `accessibilityState={{ selected: !!current }}` (Plan 2 rule). Their press is `useLinkPress({ href, onPress: close })`.
  - The overlay `accessibilityLabel` is `title`.

- [ ] Native tests:
  - The trigger opens an overlay labelled `"Menu"`.
  - Pressing a link calls `Linking.openURL(href)` and closes the overlay.
  - The `current` link exposes `selected: true`, and the others `false`.
  - `"Close menu"` closes it.
  - Controlled `isOpen` works.
  - `secondary` renders.
- [ ] Commit with `feat(native): add MenuOverlay; move web menu overlay to react-aria hooks`.

### Task 8: ToastRegion and the shared queue

**Interfaces:**
- Produces (core, `toast/queue.ts`, re-exported by both public packages):
  - `ToastOptions`, `ToastContentValue`, `ToastQueueHandle` exactly as `web/lib/toast.ts` defines them today.
  - `createToastQueue(): ToastQueueHandle` and `toast` (the default shared queue). They are built on `react-stately`'s `ToastQueue` with `maxVisibleToasts: 3`. An action means no timeout. The default timeout is 5000.
  - `getQueue(handle): ToastQueue<ToastContentValue>`, internal. It is today's `getRacQueue`, renamed, and it still throws on a foreign function.
  - `ToastPlacement = "bottom-end" | "bottom" | "top-end" | "top"`.
  - `ToastRegionOwnProps = { queue?: ToastQueueHandle; placement?: ToastPlacement; "aria-label"?: string /* "Notifications" */ }`.
  - `TOAST_CLOSE_GLYPH = "×"`, `TOAST_CLOSE_LABEL`. Copy the current close button's accessible name verbatim from `ToastBase.tsx`.
  - Recipes return `Recipe<"toast" | "content" | "title" | "description" | "action" | "close" | "marker">`. They take `{ color }` (Playful) or `{ tone }` (Soft) per toast.
- Web:
  - `lib/toast.ts` becomes a re-export of core.
  - `ToastBase` uses `useToastQueue(getQueue(queue))` + `useToastRegion` + `useToast` per toast, with `useButton` for action and close. Hover/focus pause come from `useToastRegion`.
  - Entry animation keeps the `starting:` literals.
  - It renders nothing while `visibleToasts` is empty.
- Native:
  - The region is an absolutely positioned `View` with `pointerEvents="box-none"`, placed by `placement` + `insets`, and `accessibilityLabel` = `aria-label`. It renders nothing while empty.
  - Each toast mirrors `@react-aria/toast` `useToast`'s timer handling: on mount it calls `toast.timer?.reset(toast.timeout)`, and on unmount it pauses. **Read that hook's source in the installed version first** and match it.
  - `onPressIn` on any toast → `state.pauseAll()`. `onPressOut` → `resumeAll()`.
  - While `AccessibilityInfo.isScreenReaderEnabled()` is true (initial value plus the `screenReaderChanged` listener), the region calls `pauseAll()`.
  - A newly visible toast is announced with `AccessibilityInfo.announceForAccessibility(title + ". " + description)`, and has `accessibilityLiveRegion="polite"`.
  - Enter uses `OVERLAY_MOTION`. There is no exit animation (same as web).

- [ ] Core tests: move `lib/toast.test.ts` verbatim (imports only). Add one test: `toast` called at module load, before any subscriber, is in `visibleToasts` once a subscriber attaches.
- [ ] Native tests (fake timers):
  - A toast shows its title, description and action.
  - Auto-close happens at 5000 ms.
  - An action toast survives 60 s.
  - Pressing the action runs `onAction` and closes the toast.
  - `×` closes it.
  - At most 3 show at once, and the 4th appears after one closes.
  - **Review Focus 1:** `isScreenReaderEnabled` mocked to `true` → no close at 10 s. Holding `pressIn` → no close at 10 s, and after `pressOut` it closes 5 s later.
  - **Review Focus 2:** an early `toast()` before mount appears on mount and closes at 5 s. A `toast()` with no region mounted does not throw.
  - Two `createToastQueue()` regions stay isolated.
  - `ToastRegionSoft` with `tone="red"` → marker bg `SOFT_HEX.red`.
- [ ] Commit with `feat(native): add ToastRegion; move the toast queue to core and web toasts to react-aria hooks`.

### Task 9: Table

**Interfaces:**
- Produces (core):
  - Move `TableColumn<T>`, `SortValue`, `TableSortDescriptor`, the label union (`TableLabelProps`) and the row-action XOR (`TableRowActions<T>`) from `tableTypes.ts` unchanged.
  - Move `compareSortValues` and `sortRows` from `sortRows.ts` unchanged, together with their test.
  - `TableOwnProps<T> = { columns; rows; getRowId; emptyState?: ReactNode; sortDescriptor?; defaultSortDescriptor?; onSortChange? } & TableLabelProps & TableRowActions<T>`.
  - `useTableSort({ columns, rows, sortDescriptor, defaultSortDescriptor, onSortChange })` returns `{ descriptor, rows, toggle(columnId) }`.
    - It wraps `useControlledState`.
    - Uncontrolled: `rows` are sorted.
    - Controlled: `rows` keep the consumer's order (today's rule).
    - `toggle` goes asc → desc → asc.
    - An unknown column keeps the input order.
  - `rowHeaderId(columns)`: the explicit `isRowHeader` column, else the first column.
  - `cellText(value)`: `Date` → `toLocaleDateString()`, as today.
  - `SORT_GLYPH = { ascending: "↑", descending: "↓", none: "↕" }`.
  - Recipes return `Recipe<"wrapper" | "table" | "column" | "columnSorted" | "sortIcon" | "row" | "rowActionable" | "cell" | "rowHeaderCell" | "alignEnd" | "empty">`. They come from `lib/table.ts`.
    - Soft `row.at.odd` = paper/50.
    - Playful `row.at.last` drops the bottom border.
    - `alignEnd` = `textAlign: "end", tabular`.
    - `*_RAC_FOCUS`, `cursor-pointer` and `overflow-x-auto` stay web literals.
- Web:
  - `useTableState` (with `sortDescriptor` from `useTableSort`) + `useTable`, `useTableRowGroup`, `useTableHeaderRow`, `useTableColumnHeader`, `useTableRow`, `useTableCell`, with the collection built from `react-stately`'s `TableHeader`, `Column`, `TableBody`, `Row`, `Cell`.
  - `getRowHref` rows use `href` on `useTableRow`. `RouterProvider` comes from `react-aria`, and `TableBase.test.tsx` changes only that import (list it in the commit body).
  - No selection.
- Native:
  - The wrapper is a horizontal `ScrollView`. Its content `minWidth` = `columns.length × TABLE_MIN_COL_W` (120). Each cell is `flex: 1, minWidth: 120`.
  - Rows render with a plain `map`, not `FlatList` (see Calls).
  - The header row has `role="row"`. Each header has `role="columnheader"`.
    - A sortable header is a `Pressable` with `accessibilityRole="button"`, `accessibilityLabel={label}`, and `accessibilityValue={{ text: "sorted ascending" | "sorted descending" | "not sorted" }}`.
  - Body rows have `role="row"` and `accessibilityLabel` = `"<col label>: <cell text>"` joined with `", "`, using string cells only.
    - An actionable row is a `Pressable` with `accessibilityRole` `"link"` (`getRowHref`, via `useLinkPress`) or `"button"` (`onRowAction`).
  - `odd` / `last` are passed in `SlotState`.

- [ ] Core tests: `sortRows` tests moved. `useTableSort`:
  - Uncontrolled `toggle("age")` twice → desc order.
  - Controlled → rows unchanged, `onSortChange` payload `{ column: "age", direction: "ascending" }`.
  - **Review Focus 5:** an unknown column → input order. Missing values last in both directions.
- [ ] Native tests:
  - **Review Focus 5:** `rows=[]` → 3 column headers and `emptyState`. `columns=[]` → renders.
  - Pressing a sortable header reorders the rows and updates `accessibilityValue`.
  - An `onRowAction` row press passes the row.
  - A `getRowHref` row press opens the URL.
  - A non-actionable row is not pressable.
  - A Soft odd row bg is `rgba` paper at 0.5.
  - A `Date` cell shows `toLocaleDateString()`.
- [ ] **End of task:** `grep -rln "react-aria-components" packages/react/src` returns only `_base/AudioPlayer/AudioPlayerBase.tsx`. Delete what remains unused in `lib/overlays.ts` / `lib/table.ts` (keep only web-only literals).
- [ ] Commit with `feat(native): add Table; move web table to react-aria hooks`.

### Task 10: Fixture screens, docs, checks and simulator pass

**Files:**
- Modify:
  - `apps/expo-smoke/App.tsx`: register `Overlays` and `Collections` in `SCREENS`.
  - Create `apps/expo-smoke/screens/{OverlaysScreen,CollectionsScreen}.tsx`. Cover every skin in every look:
    - A Modal of each size and an alertdialog.
    - A MenuOverlay.
    - One mounted `ToastRegion*` per look, with buttons that fire a plain toast, an action toast and a 4-toast burst.
    - Tabs with a disabled tab.
    - DateStrip across a year boundary.
    - Carousel with 3 slides.
    - A sortable Table with an actionable row, plus an empty Table.
  - The native section of `README.md`:
    - ToastRegion mounts at the app root and takes `insets`.
    - Timers pause under a screen reader and on press.
    - Carousel swipes.
    - Table scrolls horizontally with 120 px minimum columns.
    - Swiss wipe is a fade.
    - `aria-describedby` is a no-op.
- [ ] **Step 1:** Run the full CI list from Plan 1 Task 10 locally, plus `pnpm lint:pins`. Expected: all pass, and `check:parity` lists only the Plan 5 families as not yet ported.
- [ ] **Step 2:** Run `expo export`, then `grep -r "@bauhaus/" apps/expo-smoke/dist`. Expected: no matches.
- [ ] **Step 3:** Do a manual pass on one iOS simulator and one Android emulator, per look:
  - Modal open and close, Android back, the alertdialog scrim, and focus returning to the trigger under VoiceOver/TalkBack.
  - MenuOverlay links.
  - Toast placement under the notch with `insets`, the announcement, and the pause under VoiceOver.
  - Tabs, and DateStrip French weekdays on Android Hermes.
  - Carousel swipe and buttons with reduce-motion on and off.
  - Table horizontal scroll, sort, and the row read-out.

  Record the results in the commit body, or mark them PENDING as Plan 3 did.
- [ ] **Step 4:** Commit with `test(native): cover overlays and collections in the Expo fixture`.

---

## Calls made in this plan (author to check)

1. **The toast queue moves to core**, built on `react-stately`'s public `ToastQueue`. Each public package bundles its own copy, which is fine because an app installs only one. Web keeps the same exports.
2. **Web Table leaves RAC for `react-aria` table hooks**, following spec approach A. This is the riskiest web swap. If the grid keyboard behaviour or the snapshot fights the hooks, the fallback is to keep RAC for **Table only** on web and add it to the Plan 6 close-out list, as Plan 3 allowed for Select.
3. **Native Table is a View grid with 120 px minimum columns and a plain `map`.** It does not use `FlatList`, because tables in this library are small and nesting it in a horizontal `ScrollView` causes warnings. There is no new column-width prop.
4. **Native Carousel swipes** (paged `ScrollView`), and web does not. That is a platform-native behaviour under the spec's "same API, platform-native behaviour" rule. The props are unchanged.
5. **The Swiss wipe becomes a fade on native.** `clip-path` has no RN equivalent, and a `scaleY` reveal would distort the text.
6. **ToastRegion gets a native-only `insets` prop** instead of a `react-native-safe-area-context` peer. That library is not in the spec's allowed peer list.
7. **Native focus return and announcements** use `AccessibilityInfo` (`setAccessibilityFocus`, `announceForAccessibility`). On native these stand in for web focus restore and live regions.

## Next plans (unchanged order)

5. **Plan 5: Charts and decorations.** Also covers AudioPlayer, the last RAC user.
6. **Plan 6: Close-out.**
