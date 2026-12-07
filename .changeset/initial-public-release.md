---
"bauhaus-react": major
"bauhaus-react-native": major
---

Initial public release.

Bauhaus-style components in three looks (Playful, Swiss and Soft) for React with Tailwind CSS v4 (`bauhaus-react`) and for React Native (`bauhaus-react-native`), sharing one design-token set and one API.

### Added

- `--radius-bh-soft-sm` (6px, `rounded-bh-soft-sm`) for Soft elements under 32px, such as the checkbox and bar ends, where the 20px radius would round them into pills.
- Line charts show a legend when they have two or more series, on web and native. Playful series also get dash patterns, so colour is never the only cue.
- `BarChartPlayful` and `LineChartPlayful` accept `highlight` (web and native).
- `AudioPlayerSoft` accepts `renderTime` (web and native).
- `StackCardSwiss` accepts `accent` to draw the spine in the Swiss accent (web and native).

### Changed

- **BREAKING:** Playful look components take `tone` instead of `color`, on `bauhaus-react` and `bauhaus-react-native`: `ButtonPlayful`, `TagPlayful`, `StackCardPlayful`, `ProjectCardPlayful` (including `tag.tone`), `SparklinePlayful`, `SwitchPlayful`, `CheckboxPlayful` and `RadioGroupPlayful`. Passing `color` is now a type error. Primitives and decorations (`Shape`, `Pattern`, `Stamp`, `SkewBar`, `Ribbon`, `MediaBlock`, ...) keep `color`: `tone` is the accent on a look component, `color` is the paint on a look-agnostic primitive.
- **BREAKING:** `BarChartPlayful`, `LineChartPlayful` and `DonutChartPlayful` take `tones` instead of `colors`, on both packages.
- **BREAKING:** `ToastOptions` has a single `tone` field on both packages. Playful reads Playful colours and falls back to blue; Soft reads Soft tones and falls back to neutral; Swiss ignores it.
- Changed defaults:
  - `ButtonSwiss` is square at every size (`sm` was a pill).
  - `IconButtonSwiss` defaults to `solid` (was `outline`).
  - `StackCardSwiss` draws an ink spine unless `accent` is set (was always accent).
  - `BarChartPlayful` draws every bar red (was cycling red, blue and yellow).
  - The `SparklinePlayful` dot is blue (was red), and `BarChartSoft` defaults to red (was blue), following the Kandinsky pairing.
  - `ProjectCardPlayful` and `SkewBar` default to yellow (was orange).
- Swiss and Soft text links are underlined at rest.
- Playful `TopBar` and `Footer` use 2px ink rules, like other Playful surfaces.
- Donut legend swatches follow each look's shape: circles in Playful and Soft, squares in Swiss.
- The Soft checkbox and Soft bar ends use `--radius-bh-soft-sm` (the value is still 6px).
- Soft `Chip` uses charcoal, like other Soft solids.
- The Soft placeholder is lightened while keeping 4.5:1 contrast on sand.
- The Swiss toast is framed with a 1px rule under its 2px ink top rule.
- Swiss chart series reach at least 3:1 contrast against the ground.
- Checkbox and Switch option text matches the RadioGroup option text.
- The Swiss Switch track matches Playful and Soft (`h-7 w-12`).

### Removed

- **BREAKING:** the `--color-bh-teal` and `--color-bh-khaki` tokens. They were reserved for later looks and no component used them.
- **BREAKING:** `ToastOptions.color` (use `tone`).

### Fixed

- Soft `Button` and `IconButton` no longer show hover (web) or pressed (native) styles when disabled.
- The invalid state shows on the control in every look, not only in the message.
- Focus rings match across looks. The inline copies are replaced by the shared constant.
