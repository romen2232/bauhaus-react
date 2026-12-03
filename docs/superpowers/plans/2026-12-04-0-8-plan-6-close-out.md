# 0.8 Plan 6 — Close-out

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make `feat/0.8-react-native` ready to merge. Both packages are at `0.8.0` and a CI check keeps them in lockstep. The native peer ranges state the Expo SDK 58 floor. The README documents native install, fonts and local linking. The simulator passes left PENDING by Plans 2–5 are run and recorded.

**Architecture:** No component code changes unless the manual pass finds a bug. Two small guards join the existing `scripts/` checks. They follow the `check-private-pins.ts` pattern: a pure function with a unit test, plus a CLI block. Doc drift is pinned by a root vitest test that reads `README.md` against the token and `package.json` sources.

**Tech Stack:** Same as Plans 1–5: pnpm 10 workspaces, Node 24 `--experimental-strip-types` scripts, root vitest for `scripts/**/*.test.ts`, RN 0.88.1, Expo SDK 58, Reanimated 4.7.1, `react-native-svg` 15.16.0. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-03-react-native-0-8-design.md`
**Previous plans:** Plans 1–5 are done (`NOT_YET_PORTED` is empty at `03f579a`). Their Global Constraints still apply.

## Global Constraints

- Everything in Plans 1–5's Global Constraints, unchanged. Web output is frozen: `pnpm vitest run` without `-u` and `pnpm -r test` are the gate.
- **Lockstep:** `bauhaus-react` and `bauhaus-react-native` both have version `0.8.0`, and each `export const VERSION` in `src/index.ts` matches its `package.json`.
- **Nothing is published.** Do not add `publishConfig`, a release workflow, npm metadata or `prepublishOnly`. Those are 1.0 scope (`docs/missing.md`).
- **No `bauhaus-react` API change:** the same exports, props, peer deps (`react@^19`, `react-dom@^19`, `tailwindcss@^4`) and `theme.css`.
- **Native peers are limited to** `react-native-svg`, `react-native-reanimated` and `react-native-gesture-handler`, plus `react` and `react-native`. Declare only the ones the source imports.
- **No `expo-*` runtime import** in `packages/react-native/src`. Expo packages appear in the README only.
- Commits use conventional commits with no AI attribution lines.

## Review Focus

1. **An app outside the monorepo installs the native package from a local path.** With `"bauhaus-react-native": "file:<path>/packages/react-native"`, Metro bundles it with one copy of React and no `@bauhaus/*` request. → Task 4 Step 2 (manual, fresh Expo app).
2. **One package gets bumped alone.** A later version bump to only `bauhaus-react`, or a stale `VERSION` const, fails CI with a message naming both versions. → Task 1 tests.
3. **The app forgets fonts, or registers the wrong names.** The README's `useFonts` keys are exactly the family names in `@bauhaus/tokens` `font.*.native`. The README says that unregistered families fall back silently to the system font. → Task 3 test.
4. **Peer ranges.** An Expo SDK 58 app (RN 0.88.x, Reanimated 4.7.x, svg 15.16.x) satisfies every peer with no warning. An app without `react-native-gesture-handler` gets no missing-peer warning, because the library never imports it. → Task 2 tests, plus `pnpm install` output in Task 2 Step 4.
5. **Web consumers on 0.7 upgrade to 0.8 with no visible change.** The characterization snapshots, `consumer-smoke`, the Storybook a11y check and the site build all pass with no snapshot update. → Task 5 Step 1.

---

## File structure (end of plan)

```
scripts/check-versions.ts (+ .test.ts)      lockstep + VERSION const guard (new)
scripts/native-peers.test.ts                peer ranges and "every peer is imported" (new)
scripts/readme.test.ts                      README fonts / stale text / dev commands (new)
packages/react/package.json                 version 0.8.0
packages/react/src/index.ts, smoke.test.ts  VERSION 0.8.0
packages/react-native/package.json          peer floors; gesture-handler peer removed
package.json                                lint:versions script
.github/workflows/ci.yml                    runs lint:versions
README.md                                   React Native section finalised
docs/0.8-native-manual-pass.md              recorded simulator results (new)
```

### Task 1: Lockstep versions

**Files:**
- Create: `scripts/check-versions.ts`, `scripts/check-versions.test.ts`
- Modify: `package.json` (add `"lint:versions": "node --experimental-strip-types scripts/check-versions.ts"`), `.github/workflows/ci.yml` (add `- run: pnpm lint:versions` right after `pnpm lint:pins`), `packages/react/package.json` (`"version": "0.8.0"`), `packages/react/src/index.ts` (`VERSION = "0.8.0"`), `packages/react/src/smoke.test.ts`

**Interfaces:**
- Produces: `export type VersionPackage = { name: string; version: string; versionConst: string | undefined }` and `export function findVersionDrift(packages: VersionPackage[]): string[]` (empty means OK).

- [ ] **Step 1: Write the failing tests** in `scripts/check-versions.test.ts`:

```ts
const web = (v: string, c: string | undefined = v) => ({ name: "bauhaus-react", version: v, versionConst: c });
const native = (v: string, c: string | undefined = v) => ({ name: "bauhaus-react-native", version: v, versionConst: c });

it("passes when both packages and both VERSION consts agree", () => {
  expect(findVersionDrift([web("0.8.0"), native("0.8.0")])).toEqual([]);
});
it("reports packages out of lockstep", () => {
  expect(findVersionDrift([web("0.7.0"), native("0.8.0")])).toEqual([
    "bauhaus-react-native: version 0.8.0 differs from bauhaus-react 0.7.0; public packages version in lockstep",
  ]);
});
it("reports a stale VERSION const", () => {
  expect(findVersionDrift([web("0.8.0", "0.7.0"), native("0.8.0")])).toEqual([
    'bauhaus-react: src/index.ts exports VERSION "0.7.0" but package.json says 0.8.0',
  ]);
});
it("reports a missing VERSION const", () => {
  expect(findVersionDrift([web("0.8.0"), native("0.8.0", undefined)])).toEqual([
    "bauhaus-react-native: src/index.ts has no `export const VERSION`",
  ]);
});
```

- [ ] **Step 2:** Run `pnpm vitest run scripts/check-versions.test.ts`. Expected: FAIL, module not found.
- [ ] **Step 3: Implement `findVersionDrift`.** The first package is the reference for lockstep. The CLI block (guarded by `process.argv[1] === fileURLToPath(import.meta.url)`, as in `check-private-pins.ts`) reads `packages/{react,react-native}/package.json`. It parses `VERSION` from each `src/index.ts` with `/export const VERSION = "([^"]+)"/`, prints each message and exits 1 on any drift.
- [ ] **Step 4:** Run the test (PASS). Then run `pnpm lint:versions`. Expected: FAIL naming `0.7.0`. This proves the CLI sees the real drift.
- [ ] **Step 5: Bump `bauhaus-react` to 0.8.0** in `package.json`, `VERSION` and `smoke.test.ts` (`expect(lib.VERSION).toBe("0.8.0")`). Run `pnpm lint:versions && pnpm --filter bauhaus-react test`. Expected: both pass.
- [ ] **Step 6:** Commit with `chore: version both packages at 0.8.0 and check they stay in lockstep`.

### Task 2: Native peer floors

**Files:**
- Create: `scripts/native-peers.test.ts`
- Modify: `packages/react-native/package.json` (`peerDependencies` only; leave `devDependencies` alone)

- [ ] **Step 1: Write the failing tests.** Read `packages/react-native/package.json`, and walk `packages/react-native/src`, skipping `*.test.*` and `__tests__`.

```ts
it("states the Expo SDK 58 floor for every peer", () => {
  expect(pkg.peerDependencies).toEqual({
    react: "^19.0.0",
    "react-native": ">=0.88.0",
    "react-native-reanimated": "^4.7.0",
    "react-native-svg": "^15.16.0",
  });
});
it("declares only peers the source imports", () => {
  for (const peer of Object.keys(pkg.peerDependencies).filter((p) => p !== "react")) {
    expect(sources.some((s) => s.includes(`from "${peer}"`)), peer).toBe(true);
  }
});
```

- [ ] **Step 2:** Run `pnpm vitest run scripts/native-peers.test.ts`. Expected: FAIL on the `"*"` ranges and the extra `react-native-gesture-handler`.
- [ ] **Step 3:** Set `peerDependencies` to the exact map from Step 1. This drops `react-native-gesture-handler`, which no file in `src` imports (the scrubber uses the responder system, per Plan 5 call 5).
- [ ] **Step 4:** Run the test (PASS). Then run `pnpm install` and confirm there is no peer warning for `bauhaus-react-native`, `apps/expo-smoke` or the lockfile. Then run `pnpm --filter bauhaus-react-native test` and `pnpm --filter expo-smoke exec expo export --platform android --platform ios`. Expected: all pass.
- [ ] **Step 5:** Commit with `fix(native): state the Expo SDK 58 peer floor and drop the unused gesture-handler peer`.

### Task 3: README for 0.8

**Files:**
- Create: `scripts/readme.test.ts`
- Modify: `README.md`

**Interfaces:**
- Consumes: `font` from `packages/tokens/src/font.ts` (import by relative path).

- [ ] **Step 1: Write the failing tests:**

```ts
const nativeFamilies = Object.values(font).flatMap((f) => Object.values(f.native)).sort();

it("registers exactly the token font families in the useFonts example", () => {
  const block = readme.match(/useFonts\(\{([\s\S]*?)\}\)/)![1];
  const keys = [...block.matchAll(/"([\w-]+)":/g)].map((m) => m[1]).sort();
  expect(keys).toEqual(nativeFamilies); // 7 names, Outfit-Regular … InterTight-Bold
});
it("has no stale 0.8 text", () => {
  expect(readme).not.toMatch(/React Aria Components|in progress|being built in plans/);
});
it("lists only dev commands that exist", () => {
  // each line `pnpm <script>` in the ```sh block under "## Development" is a root script,
  // and `pnpm --filter <pkg> <script>` is a script of packages/<dir> with that name
});
```

Write the third test's body. It maps each package name to its directory by reading `packages/*/package.json`.

- [ ] **Step 2:** Run `pnpm vitest run scripts/readme.test.ts`. Expected: FAIL on all three tests.
- [ ] **Step 3: Edit `README.md`:**
  - **Intro and Requirements.** Name both packages. Replace the "React Aria Components" sentence with: web interactive widgets use `react-aria` hooks and `react-stately`, and both install as dependencies.
  - **Rename the native section** to `## React Native`. Open it with these subsections, in order. Keep the existing divergence list after them.
    - **Install.** Neither package is on npm before 1.0. Show the local-path form: `"bauhaus-react-native": "file:../bauhaus-react/packages/react-native"`. Build it first with `pnpm --filter bauhaus-react-native build`, and rebuild and reinstall after each change. Then list the peers, installed with `npx expo install`. Copy their names from `apps/expo-smoke/package.json`, including `react-native-worklets` if it is listed there for Reanimated 4. Do not include `react-native-gesture-handler`.
    - **Fonts.** The library loads no fonts. Unregistered families fall back silently to the system font. Give an `expo-font` `useFonts` example that registers the 7 token names from `@expo-google-fonts/{outfit,inter,inter-tight}`. Map `"Outfit-Black"` to `Outfit_800ExtraBold`, because web loads 800 as Outfit's heaviest face. Map the others to `*_400Regular` / `*_700Bold`. The app hides its splash screen until the fonts load.
    - **Requirements.** Expo SDK 58+ / RN 0.88+, New Architecture only. Bare React Native works if the peers are installed.
  - **Development.** Replace the block with commands that exist: `pnpm -r test`, `pnpm -r typecheck`, `pnpm vitest run` (repo checks), `pnpm --filter bauhaus-react build`, `pnpm --filter bauhaus-react smoke`, `pnpm --filter bauhaus-react storybook`, `pnpm --filter bauhaus-react-native build`, `pnpm check:parity`, `pnpm lint:versions`, `pnpm site:dev`.
- [ ] **Step 4:** Run `pnpm vitest run scripts/readme.test.ts`. Expected: PASS.
- [ ] **Step 5:** Commit with `docs: document native install, fonts and local linking for 0.8`.

### Task 4: Manual simulator pass (merge gate)

The spec requires one iOS simulator and one Android emulator pass per look before release. Plans 2–5 each left theirs PENDING. This task runs them all at once. It needs a machine with Xcode and Android Studio. **If the executor has no simulators, stop after Step 1 and hand the checklist to the author. Do not mark the task done and do not merge.**

**Files:**
- Create: `docs/0.8-native-manual-pass.md`

- [ ] **Step 1: Write the checklist.** Make one table per group with columns `Check | iOS | Android | Notes`. Each check is done once per look (Playful, Swiss, Soft). Copy the items verbatim from the PENDING notes in these commit bodies (`git log main..HEAD --grep=PENDING -i --format=%B`):
  - **Plan 2:** pressed visuals, group press, BottomNav current, TopBar meta on a tablet, VoiceOver/TalkBack names.
  - **Plan 3:** typing and keyboard type per `type`. Switch animation with reduce motion on and off. Radio selection. Select: open/close, flip above, Android back, first-frame position. The "(required)" marker and error hint as read by the screen reader.
  - **Plan 4:** Modal open/close, Android back, the alertdialog scrim, and focus returning to the trigger. MenuOverlay links. Toast under the notch with `insets`, its announcement and the screen-reader pause. Tabs. DateStrip French weekdays on Hermes. Carousel swipe and buttons, with reduce motion on and off. Table scroll, sort and row read-out.
  - **Plan 5:** chart width after rotation, tap tooltips and the spoken summaries. AudioPlayer scrubber drag and swipe seek. Shape and Stamp spin, and KineticRule, with reduce motion on and off. Grain and halftone density. Stamp text on a path on Android.
  - **README claim:** Soft ProjectCard media in colour on iOS and greyscale on Android 12+.
- [ ] **Step 2: Local-link check (Review Focus 1).** Outside the repo, run `npx create-expo-app@latest --template blank-typescript`. Add the dependency and fonts exactly as the README now says. Render one Button per look and one BarChart. Expected: `npx expo start` bundles on both platforms, the text uses Outfit/Inter, and `npx expo export` output has no `@bauhaus/` string.
- [ ] **Step 3: Run every check** in `apps/expo-smoke` (`pnpm --filter expo-smoke ios` / `android`) and fill in the table: ✅, or ❌ with a note.
- [ ] **Step 4: Handle each ❌.**
  - If it is a library bug: follow superpowers:systematic-debugging. Write a failing `@testing-library/react-native` test where the behaviour can be tested, fix it, and make one `fix(native): …` commit per bug. Re-check the failed row on the device it failed on.
  - If it shows a README claim is wrong: correct the README in the same commit as the table.
- [ ] **Step 5:** Commit the filled table with `test(native): record the 0.8 simulator pass`. Every row must be ✅, or ❌ with a linked fix commit.

### Task 5: Final gate and hand-off

- [ ] **Step 1: Run the whole CI list plus the web-only gates that are not in `ci.yml`:**
  - `pnpm install --frozen-lockfile`, `pnpm -r typecheck`, `pnpm -r test`, `pnpm vitest run`
  - `pnpm lint:boundaries`, `pnpm check:parity`, `pnpm lint:pins`, `pnpm lint:versions`
  - `pnpm --filter bauhaus-react smoke`, `pnpm --filter bauhaus-react smoke:storybook`
  - `pnpm --filter bauhaus-react-native build`, `pnpm lint:dist packages/react/dist packages/react-native/dist`
  - `pnpm --filter expo-smoke exec expo export --platform android --platform ios`
  - `pnpm site:typecheck`, `pnpm site:test`, `pnpm site:build` (the Pages workflow runs these)

  Expected: all pass, with no snapshot written (`git status` shows no `__snapshots__` change) and `check:parity` reporting nothing to port.
- [ ] **Step 2:** Commit the untracked plan files (`docs/superpowers/plans/2026-12-03-0-8-plan-{2,3,4}-*.md` and this plan) with `docs: add 0.8 implementation plans 2 to 6`.
- [ ] **Step 3:** Run a fresh whole-branch review of `main..HEAD` (superpowers:requesting-code-review) against the spec's Goals, Anti-goals and Platform-native list. Fix the confirmed findings, each with a test.
- [ ] **Step 4:** Hand off with superpowers:finishing-a-development-branch. The author chooses how to merge into `main`.

---

## Calls made in this plan (author to check)

1. **`react-native-gesture-handler` leaves the peer list.** No source file imports it. Keeping it would make every app install a library it does not use. The spec allows it as a peer but does not require it. Re-add it the day a component imports it, and the Task 2 test will ask for exactly that.
2. **Peer floors are `>=0.88.0` / `^4.7.0` / `^15.16.0`.** That is the Expo SDK 58 floor the spec sets. `react-native` gets `>=` because RN minors are its breaking releases, and the New-Architecture-only floor is the real constraint.
3. **Local install uses `file:`, not `link:`.** pnpm copies a `file:` directory into the app. That avoids a second React copy through a symlink, and Metro does not need symlink config. The cost: rebuild and reinstall after each library change.
4. **The README maps `Outfit-Black` to the 800 weight**, matching what web actually renders. 900 would look heavier on native than on web.
5. **No CHANGELOG in 0.8.** `main` has none. `chore/0.9-consistency` starts one, and 1.0 owns release notes. Adding one here would only create a merge conflict.
6. **The simulator pass gates the merge, not a publish.** 0.8 publishes nothing. The spec's "before release" is read as "before `feat/0.8-react-native` merges", because merging is what 0.8 ships.

## After 0.8

- `chore/0.9-consistency` was cut from the pre-monorepo `src/` layout. Rebasing it onto the merged 0.8 means replaying the `tone` rename and the look fixes onto `packages/{core,react,react-native}`, for both platforms. Plan that as its own work; it is not part of this plan.
