# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Entries marked **BREAKING** need a code change when you upgrade.

## [Unreleased]

### Added

- `--radius-bh-soft-sm` (6px, `rounded-bh-soft-sm`) for Soft elements under 32px, such as the checkbox and bar ends, where the 20px radius would round them into pills.
- Line charts show a legend when they have two or more series. Playful series also get dash patterns, so colour is never the only cue.
- `BarChartPlayful` and `LineChartPlayful` accept `highlight`.
- `AudioPlayerSoft` accepts `renderTime`.
- `StackCardSwiss` accepts `accent` to draw the spine in the Swiss accent.

### Changed

- **BREAKING:** Playful look components take `tone` instead of `color`: `ButtonPlayful`, `TagPlayful`, `StackCardPlayful`, `ProjectCardPlayful` (including `tag.tone`), `SparklinePlayful`, `SwitchPlayful`, `CheckboxPlayful` and `RadioGroupPlayful`. Passing `color` is now a type error. Primitives and decorations (`Shape`, `Pattern`, `Stamp`, `SkewBar`, `Ribbon`, `MediaBlock`, ...) keep `color`: `tone` is the accent on a look component, `color` is the paint on a look-agnostic primitive.
- **BREAKING:** `BarChartPlayful`, `LineChartPlayful` and `DonutChartPlayful` take `tones` instead of `colors`.
- **BREAKING:** `ToastOptions` has a single `tone` field. Playful reads Playful colours and falls back to blue; Soft reads Soft tones and falls back to neutral; Swiss ignores it.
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
- `VERSION` is read from `package.json` at build time.

### Removed

- **BREAKING:** the `--color-bh-teal` and `--color-bh-khaki` tokens. They were reserved for later looks and no component used them.
- **BREAKING:** `ToastOptions.color` (use `tone`).

### Fixed

- Soft `Button` and `IconButton` no longer show hover styles when disabled.
- The invalid state shows on the control in every look, not only in the message.
- Focus rings match across looks. The inline copies are replaced by the shared constant.
