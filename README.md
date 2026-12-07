# bauhaus-react

Bauhaus-style components for React with Tailwind CSS v4, and for React Native: flat colour, primitive shapes, hard geometry, in three looks.

[![npm: bauhaus-react](https://img.shields.io/npm/v/bauhaus-react?label=bauhaus-react)](https://www.npmjs.com/package/bauhaus-react)
[![npm: bauhaus-react-native](https://img.shields.io/npm/v/bauhaus-react-native?label=bauhaus-react-native)](https://www.npmjs.com/package/bauhaus-react-native)
[![Downloads per month](https://img.shields.io/npm/dm/bauhaus-react?label=downloads)](https://www.npmjs.com/package/bauhaus-react)
[![License: MIT](https://img.shields.io/github/license/romen2232/bauhaus-react)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/romen2232/bauhaus-react/release.yml?branch=main&label=CI)](https://github.com/romen2232/bauhaus-react/actions/workflows/release.yml)

**[Live showcase](https://romen2232.github.io/bauhaus-react/)** · **[Documentation](https://romen2232.github.io/bauhaus-react/docs/getting-started/install)** · **[Accessibility](https://romen2232.github.io/bauhaus-react/docs/accessibility)**

<img src="docs-assets/showcase.png" width="640" alt="Three sections of the showcase site, each built with a different look: Soft with rounded sand panels, Playful with pill tabs and a hard-shadow table, and Swiss with hairline charts" />

## Features

- **Three looks** (Playful, Swiss, Soft), each with its own components. Mix them by choosing what you import.
- **Web and React Native** packages with matching component names, checked in CI.
- **More than buttons and cards:** forms, tables, charts, overlays, navigation and geometric decoration.
- **Accessible by design**, targeting WCAG 2.2 AA. Interactive web widgets are built on [React Aria](https://react-spectrum.adobe.com/react-aria/).
- **Themeable** through `bh-*` design tokens. On the web, your `className` wins over the component's own classes.

## Packages

| Package | Platform | Requires | Reference |
|---|---|---|---|
| [`bauhaus-react`](packages/react) | Web | React 19, Tailwind CSS 4 | [README](packages/react/README.md) |
| [`bauhaus-react-native`](packages/react-native) | React Native, Expo | React 19, React Native 0.88+ (Expo SDK 58), Reanimated 4.7+, react-native-svg 15.16+ | [README](packages/react-native/README.md) |

The two packages share one version and release together.

## Installation

> **Not on npm yet.** The commands below work once 1.0.0 is published. Until then, the badges above have no data.

### Web

```sh
pnpm add bauhaus-react
```

React, React DOM and Tailwind CSS are peer dependencies, so your app provides them. In your main CSS file, import the theme and let Tailwind scan the package (make the `@source` path relative to that file):

```css
@import "tailwindcss";
@import "bauhaus-react/theme.css";
@source "../node_modules/bauhaus-react/dist";
```

Then use a component:

```tsx
import { ButtonPlayful, DisplayHeading, Grid, ProjectCardPlayful } from "bauhaus-react";

export function Hero() {
  return (
    <>
      <DisplayHeading as="h1" size="4xl" echo>
        One idea
      </DisplayHeading>
      <ButtonPlayful href="/start">Get started</ButtonPlayful>
      <Grid cols={3} gap="sm">
        <ProjectCardPlayful href="/components" initial="C" title="Components" tone="pink" />
      </Grid>
    </>
  );
}
```

Fonts are not bundled: see [font setup](packages/react/README.md#fonts).

### React Native

With Expo:

```sh
npx expo install bauhaus-react-native react-native-svg react-native-reanimated react-native-worklets expo-font
```

In a bare React Native app, install the same packages with your package manager and follow the [Reanimated setup](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/).

```tsx
import { View } from "react-native";
import { ButtonPlayful, DisplayHeading, ProjectCardPlayful } from "bauhaus-react-native";

export function Hero() {
  return (
    <View style={{ gap: 16, padding: 24 }}>
      <DisplayHeading size="2xl" echo>
        One idea
      </DisplayHeading>
      <ButtonPlayful onPress={() => console.log("start")}>Get started</ButtonPlayful>
      <ProjectCardPlayful href="https://example.com" initial="C" title="Components" tone="pink" />
    </View>
  );
}
```

Fonts are not bundled: see [font setup](packages/react-native/README.md#fonts). Some behaviour differs from the web, listed under [platform differences](packages/react-native/README.md#platform-differences).

## The three looks

| Look | Suffix | Character |
|---|---|---|
| Playful geometric | `*Playful` | Primary colours, ink outlines, hard shadows, pill buttons |
| Swiss editorial | `*Swiss` | Hairlines, square geometry, one accent |
| Warm soft | `*Soft` | Rounded sand and charcoal surfaces, colour only for meaning |

Layout, type and decoration components have no suffix and work with every look. There is no theme switch or provider: the import picks the look, so one screen can use several.

```tsx
import { ButtonSoft, ButtonSwiss, TagPlayful } from "bauhaus-react";

export function Actions() {
  return (
    <>
      <div className="flex flex-wrap items-center gap-4">
        <TagPlayful tone="yellow" className="self-center">
          New
        </TagPlayful>
        <ButtonSwiss>Read</ButtonSwiss>
        <ButtonSwiss variant="outline">Archive</ButtonSwiss>
      </div>
      <div className="rounded-bh-soft bg-bh-paper p-6">
        <ButtonSoft>Save</ButtonSoft>
        <ButtonSoft variant="outline">Cancel</ButtonSoft>
      </div>
    </>
  );
}
```

The safest mix is one look per section. When two looks meet, follow the [mixing guide](https://romen2232.github.io/bauhaus-react/docs/getting-started/mixing-looks).

## Accessibility

The target is WCAG 2.2 AA. The [accessibility guide](https://romen2232.github.io/bauhaus-react/docs/accessibility) lists the computed contrast ratios and the colour pairs not to use.

## Contributing

Contributions are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) has the full guide, and the [Code of Conduct](CODE_OF_CONDUCT.md) applies. You need Node 24 or newer and pnpm 10.

```sh
pnpm install
pnpm -r test           # every package's tests
pnpm -r typecheck      # TypeScript
pnpm check:parity      # web and React Native export the same components
pnpm site:dev          # showcase and docs site
```

- **Parity:** every component change ships on web and React Native, or is listed as a parity exception with its reason.
- **Commits:** follow [Conventional Commits](https://www.conventionalcommits.org/), for example `fix(select): keep focus on the trigger`.
- **Changesets:** run `pnpm changeset` when a change touches a published package.

Report security problems privately, as described in [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © 2026 Romen Medina

## Contact

- Bugs and feature requests: [GitHub issues](https://github.com/romen2232/bauhaus-react/issues)
- Anything else: <romenmedbel@gmail.com>
