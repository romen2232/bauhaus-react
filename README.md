# bauhaus-react

Bauhaus-style components for **Tailwind CSS v4** on the web and for **React Native**: flat colour blocks, primitive shapes, hard shadows, giant geometric type.

## Packages

| Package | Platform | Docs |
|---|---|---|
| [`bauhaus-react`](packages/react) | Web, Tailwind CSS v4 | [README](packages/react/README.md) |
| [`bauhaus-react-native`](packages/react-native) | React Native / Expo | [README](packages/react-native/README.md) |

The two packages share one version and one design system, and release together.

The library mixes several Bauhaus-derived looks. Each look has its own components, and you mix looks by choosing which component to import:

| Look | Status | Suffix |
|---|---|---|
| Playful geometric | ✅ v0.2 | `*Playful` |
| Swiss editorial | ✅ v0.4 | `*Swiss` |
| Warm soft | ✅ v0.3 | `*Soft` |

Look-agnostic pieces (layout, type, decoration) have no suffix.

**Showcase:** a live site with every component in every look lives in `site/` (`pnpm site:dev`; build with `pnpm site:build`). Published at <https://romen2232.github.io/bauhaus-react/> once deployed.

## Development

```sh
pnpm -r test                                # every package's tests
pnpm -r typecheck                           # TypeScript
pnpm vitest run                             # repo checks (scripts/)
pnpm --filter bauhaus-react build           # web library build to dist/
pnpm --filter bauhaus-react smoke           # builds, then checks a consumer Tailwind build sees every class
pnpm --filter bauhaus-react storybook       # component catalogue
pnpm --filter bauhaus-react-native build    # native library build to dist/
pnpm check:parity                           # web components not yet ported to native
pnpm lint:versions                          # both packages share one version
pnpm site:dev                               # showcase site
```

## License
