# bauhaus-react

## 1.0.0-rc.0

### Major Changes

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`ce1efd7`](https://github.com/romen2232/bauhaus-react/commit/ce1efd75fcff5adcdc890aa7fd1d3d8f48b91e30) Thanks [@romen2232](https://github.com/romen2232)! - Initial public release.
  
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

### Minor Changes

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`e845c41`](https://github.com/romen2232/bauhaus-react/commit/e845c4136e09442cbc01d55ab049abc7c9330456) Thanks [@romen2232](https://github.com/romen2232)! - `BottomNav*` items accept `onClick` (web), the counterpart of `onPress` on native, for client-side routing.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`e3c7d14`](https://github.com/romen2232/bauhaus-react/commit/e3c7d14db72334cb99e079f953dedce1e183aeb2) Thanks [@romen2232](https://github.com/romen2232)! - `CardSoft` is restyled to meet WCAG AA with any content. The body and footer are now a paper surface with ink text inside a 1px charcoal outline, so nested controls (a neutral switch, a selected date, field descriptions) keep their light-ground contrast with no override. The header is a solid charcoal block with paper text, paper focus rings on web, and one decorative red circle on its trailing top corner, hidden from assistive technology; a card without a header shows a thin charcoal band instead. A linked card turns white with an ink outline on hover (web) or while pressed (native), instead of darkening. Remove any `bg-bh-paper text-bh-ink` or focus-ring overrides you added to keep controls readable inside the card.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`8550e81`](https://github.com/romen2232/bauhaus-react/commit/8550e81e9da8482c7a6ba79629e5cb63623fc6d5) Thanks [@romen2232](https://github.com/romen2232)! - An empty `isRequired` field (TextField, TextArea, Select, RadioGroup, Checkbox, Switch) is now marked invalid with the text "This field is required." once the user leaves it, not on first render. Web also marks it on form submit and clears it on form reset; native marks a text field on blur, a select closed without a choice and a toggle the user turns back off (also when a controlled app commits that change later). Every invalid field now shows text, never colour alone: `errorMessage`, then the `validate` message, then the required text, then "This value is not valid.". An explicit `isInvalid` (`true` or `false`) still wins, disabled and read-only fields show nothing (an error already shown returns once the field is editable again, for example after a failed submit that disabled the form), and a value the app clears afterwards shows no error.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`666e845`](https://github.com/romen2232/bauhaus-react/commit/666e8452c85cad2a206a766b7f5b036a02fa0ed1) Thanks [@romen2232](https://github.com/romen2232)! - The Swiss look is square: `IconButtonSwiss` (including the `CarouselSwiss` arrows) and the `AudioPlayerSwiss` play button are no longer circles. `RadioGroupSwiss` stays round, so it never reads as a checkbox.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`1fba710`](https://github.com/romen2232/bauhaus-react/commit/1fba7104f4f7042639eb8b6044a127308ed80343) Thanks [@romen2232](https://github.com/romen2232)! - Toasts accept `dismissible` (default `true`); `false` hides the close button, and the toast still closes on timeout, through its action or with `close(id)` (a toast with an action has no timeout). The toast's action and close buttons now keep the toast's inner padding from the end edge in every look. On web, sortable `Table*` headers show a pointer cursor.

### Patch Changes

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`f4cebd6`](https://github.com/romen2232/bauhaus-react/commit/f4cebd6b718f552ed6fe2973219c0533f6211d42) Thanks [@romen2232](https://github.com/romen2232)! - READMEs link to the new accessibility guide: the WCAG 2.2 AA target, computed contrast ratios and the colour pairs not to use.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`b4347fe`](https://github.com/romen2232/bauhaus-react/commit/b4347febf689d0d7aa96d3756eaaada82c37b502) Thanks [@romen2232](https://github.com/romen2232)! - Cards no longer draw an empty header or footer slot for `header={false}`, `header={null}` or an empty string (the same for `footer`), as produced by `header={show && title}`. `CardSoft` showed an empty charcoal block there; it now shows its thin band, like a card without a header.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`9f83817`](https://github.com/romen2232/bauhaus-react/commit/9f83817fe6c2a6b78af3f59c3ca8e74d158b8d09) Thanks [@romen2232](https://github.com/romen2232)! - Documented every public prop with TSDoc, including the fields of item types such as `StepperStep`, `TabItem` and `TableColumn`, so editor tooltips explain what each one does and what it defaults to. No runtime behaviour changes.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`2b5db6f`](https://github.com/romen2232/bauhaus-react/commit/2b5db6f5ed2653647783a0984f3a2c69932b8734) Thanks [@romen2232](https://github.com/romen2232)! - READMEs describe the 1.0 packages: the web README drops the old version labels, lists every `"use client"` component and documents Modal, ToastRegion and the exported palettes; the native README adds usage and tokens sections.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`f82f30c`](https://github.com/romen2232/bauhaus-react/commit/f82f30cf135d18d48905660472f2c287c2c8d94e) Thanks [@romen2232](https://github.com/romen2232)! - Switches, checkboxes and radios on a charcoal Soft surface (the `CardSoft` header, `FooterSoft`) now show a paper focus ring on web; they kept an invisible ink ring before. Surfaces set the ring colour through an inherited `--bh-ring` variable, so a `CardSoft` placed inside `FooterSoft` keeps ink rings in its paper body and footer, while a linked `CardSoft` there gets a paper ring around itself. `CardSoft` header text now wraps anywhere on web, so a long URL or single word never runs under the decorative circle (native text already breaks long words).

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`dcc484b`](https://github.com/romen2232/bauhaus-react/commit/dcc484bc206c742d43e6fb5eed7b41af29b2df7b) Thanks [@romen2232](https://github.com/romen2232)! - Labels and error messages of Soft form controls (checkbox, switch, radio group, text field, text area, select) now take the text colour of the surface they sit on, so they are readable on charcoal surfaces such as the `CardSoft` header. On light grounds they render in the surrounding text colour; field labels that were charcoal are now ink by default. Descriptions, the required marker and the control fills are unchanged.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`d5cb3bf`](https://github.com/romen2232/bauhaus-react/commit/d5cb3bfd1b646388d3670e06caebb2870ec79589) Thanks [@romen2232](https://github.com/romen2232)! - `TextLinkSoft` now takes the text colour of the surface it sits on instead of a fixed ink, so it is readable on charcoal surfaces such as the `CardSoft` header and `FooterSoft`. Its underline, its hover or pressed rule and (web) its focus ring follow the same colour; on a light ground with ink text it looks as before except that the faint underline is tinted with the text colour. Pass `text-bh-ink` (web) or a `style` colour (native) to keep a fixed one.

- [#13](https://github.com/romen2232/bauhaus-react/pull/13) [`fb76745`](https://github.com/romen2232/bauhaus-react/commit/fb767450bb88d4d6a1d9c693c08c90a21cf7b093) Thanks [@romen2232](https://github.com/romen2232)! - Fixes:
  
  - Web charts and sparklines no longer paint the hidden data table's caption over the chart in Firefox.
  - `AudioPlayerPlayful` centres the playhead on the seek bar (web).
  - `Ribbon` is at least 96px high, so it shows in a container without a height of its own. For a smaller one, add `min-h-0` (web) or `style={{ minHeight: 0 }}` (native).
