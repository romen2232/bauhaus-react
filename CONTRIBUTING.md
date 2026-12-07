# Contributing

Thanks for helping. This repository is a pnpm monorepo that publishes two packages, `bauhaus-react` (web) and `bauhaus-react-native`, in lockstep.

## Setup

Requirements: Node 24 or newer and pnpm 10 (`corepack enable` picks up the pinned version).

```sh
pnpm install
```

## Scripts

```sh
pnpm -r test                                # every package's tests
pnpm -r typecheck                           # TypeScript
pnpm vitest run                             # repo checks (scripts/)
pnpm --filter bauhaus-react build           # web library build to dist/
pnpm --filter bauhaus-react-native build    # native library build to dist/
pnpm --filter bauhaus-react smoke           # consumer Tailwind build sees every class
pnpm --filter bauhaus-react storybook       # component catalogue
pnpm site:dev                               # showcase site
pnpm check:parity                           # web components not yet ported to native
pnpm lint:boundaries                        # package import boundaries
pnpm lint:versions                          # both packages share one version
pnpm lint:pack                              # npm tarball contents
pnpm size                                   # bundle size budgets
```

CI runs all of these on every pull request.

## Monorepo layout and package boundaries

| Path | What it is | Published |
|---|---|---|
| `packages/react` | `bauhaus-react`, web components for Tailwind CSS v4 | yes |
| `packages/react-native` | `bauhaus-react-native`, React Native components | yes |
| `packages/core` | `@bauhaus/core`, shared logic and the component manifest | no, bundled into the published packages |
| `packages/tokens` | `@bauhaus/tokens`, design tokens | no, bundled into the published packages |
| `apps/expo-smoke`, `apps/next-smoke` | fixtures that CI builds against the packages | no |
| `site/` | showcase site | no |
| `scripts/` | repository guards and their tests | no |

Published packages must not list any `@bauhaus/*` package in `dependencies` or `peerDependencies`, and their `dist` must not import one. `pnpm lint:boundaries`, `pnpm lint:dist` and `pnpm lint:pack` enforce this.

## Looks and suffixes

The library has three looks: Playful, Swiss and Soft. Each look has its own components, named with a suffix (`ButtonPlayful`, `ButtonSwiss`, `ButtonSoft`). Look-agnostic pieces such as layout, type and decoration have no suffix. A new component usually needs all three looks.

## Web and React Native parity

Every web component should exist in `bauhaus-react-native` with the same name and props. `pnpm check:parity` compares both packages with the manifest in `packages/core`. A component that cannot be mirrored goes in the manifest's web-only list with the reason, and a component that is not ported yet is listed as pending until it is. Platform divergences that remain are documented in the React Native README.

## Changesets

Every pull request that changes a published package or the private packages it bundles needs a changeset:

```sh
pnpm changeset
```

Pick the bump type with the semver policy below and describe the change for users. Both packages are versioned in lockstep, so a changeset naming one of them bumps both. Pull requests that only touch the site, docs or CI do not need one. CI checks this with `pnpm lint:changeset`.

## Semver policy

- major: removing/renaming an export, prop or token; incompatible prop type change; raising a peer
  floor (React, RN, Expo, Tailwind, Reanimated, SVG);
- minor: new component, prop, token or look; visual changes to a documented look rule (called out);
- patch: fixes with no API change.

## Conventional commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `chore:`, `ci:`, `test:`, `refactor:`, with an optional scope, for example `fix(select): keep focus on the trigger`.

## Tests

Write the test first and watch it fail. Web components use Vitest and Testing Library, native components use Jest, and repository guards in `scripts/` use Vitest. Run `pnpm -r test`, `pnpm vitest run` and `pnpm -r typecheck` before opening a pull request. A change that alters the public API or a look's documented rules should update the matching README and Storybook story.
