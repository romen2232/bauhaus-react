# bauhaus-react-native

Bauhaus-style components for **React Native**, with every component of the web package [`bauhaus-react`](https://www.npmjs.com/package/bauhaus-react) in the same three looks (Playful, Swiss, Soft): flat colour blocks, primitive shapes, hard shadows, giant geometric type.

## Support matrix

| Dependency | Minimum version | Notes |
|---|---|---|
| React | `19.0.0` | |
| React Native | `0.88.0` | New Architecture |
| Expo SDK | SDK 58 | Ships React Native 0.88; bare React Native works if you install the peers |
| Reanimated | `4.7.0` | Needs `react-native-worklets` |
| react-native-svg | `15.16.0` | |
| TypeScript | `5.9.0` | Type declarations are checked in CI against TypeScript 5.9 and 7 |

The sections below cover install, fonts, usage and tokens. After them, the platform divergences from the web package.

**Showcase and docs:** <https://romen2232.github.io/bauhaus-react/>. Switch the header to bauhaus-react-native for native install steps, code samples and prop tables.

## Install

```sh
npm install bauhaus-react-native
```

Then install the peers with Expo:

```sh
npx expo install react-native-svg react-native-reanimated react-native-worklets expo-font
```

`react-native-worklets` is the Reanimated 4 runtime. The library does not need `react-native-gesture-handler`.

## Fonts

The library loads no fonts. A family that is not registered falls back silently to the system font. Register the seven names the tokens use, for example with `expo-font`:

```tsx
import { useFonts } from "expo-font";
import { Outfit_400Regular, Outfit_700Bold, Outfit_800ExtraBold } from "@expo-google-fonts/outfit";
import { Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { InterTight_400Regular, InterTight_700Bold } from "@expo-google-fonts/inter-tight";

const [loaded] = useFonts({
  "Outfit-Regular": Outfit_400Regular,
  "Outfit-Bold": Outfit_700Bold,
  "Outfit-Black": Outfit_800ExtraBold, // web loads 800 as Outfit's heaviest face
  "Inter-Regular": Inter_400Regular,
  "Inter-Bold": Inter_700Bold,
  "InterTight-Regular": InterTight_400Regular,
  "InterTight-Bold": InterTight_700Bold,
});
```

Keep the splash screen up (`expo-splash-screen`) until `loaded` is true.

## Usage

Components have the same names as on web: a look suffix (`*Playful`, `*Soft`, `*Swiss`) for the components that come in each look, and no suffix for layout, type and decoration. Mix looks by choosing which component to import.

```tsx
import { View } from "react-native";
import { ButtonPlayful, DisplayHeading, TagPlayful } from "bauhaus-react-native";

export function Welcome({ start }: { start: () => void }) {
  return (
    <View style={{ padding: 16, gap: 16 }}>
      <TagPlayful tone="yellow">New</TagPlayful>
      <DisplayHeading size="2xl">Lorem ipsum</DisplayHeading>
      <ButtonPlayful onPress={start}>Get started</ButtonPlayful>
    </View>
  );
}
```

- Pressables take `onPress`. With `href` they also open the URL through `Linking` after `onPress` runs; a relative `href` opens nothing, so route in-app screens with `onPress`.
- There is no `className`. Every component takes `style`, applied after its own styles.

## Tokens

Colours, type sizes and spacing are the web theme's tokens, compiled into every component: there is no stylesheet to load and no CSS variable to override. To colour your own views to match, import the palettes: `HEX` (the fills), `SOFT_HEX` and `SWISS_HEX`. `TEXT_ON` and `SOFT_TONE_TEXT_ON` name the text colour (`ink` or `paper`) that passes WCAG AA on each fill.

```tsx
import { Text, View } from "react-native";
import { HEX, TEXT_ON } from "bauhaus-react-native";

<View style={{ backgroundColor: HEX.blue }}>
  <Text style={{ color: HEX[TEXT_ON.blue] }}>On blue</Text>
</View>
```

## Accessibility

Bauhaus projects must be accessible. Read the [accessibility guide](https://romen2232.github.io/bauhaus-react/docs/accessibility): the WCAG 2.2 AA target, computed contrast ratios and the colour pairs not to use.

## Platform differences

Divergences from the web package:

- **Soft ProjectCard media (and MediaBlock) is greyscale on Android 12+ only.** On iOS it renders in colour unless the app enables the RN feature flag `enableSwiftUIBasedFilters` (verified from RN 0.88.1 sources, not on a simulator).
- **Wordmark is static.** Font size is 0.18 x window width, with no scroll shrink and no sticky behaviour.
- **`md` is width-based.** It means window width >= 768, so tablets get the web desktop layout.
- **No hover.** The pressed state shows the hover visuals.
- **`HighlightText.Mark` is a static property** that renders nested bold `Text`.
- **Underline thickness/offset and the TextLink arrow nudge are ignored** on native.
- **`DisplayHeading` `as` and ProjectCard `headingLevel` have no native effect**, since native has no heading levels.
- **Grid is single-column below 768**, and `cols` applies from 768 up.
- **Forms: `name` and `validationBehavior` are accepted and ignored.** There is no form to post or block. `validationDetails` is the react-stately default (a validity-like object), not a DOM `ValidityState`.
- **Select is a modal anchored list**, not the OS picker. It opens below the trigger and flips above when there is not enough room near the bottom of the screen. The Android back button closes it. Options use the `menuitem` role and the trigger uses `combobox`, since React Native has no `option`/`listbox` role.
- **Switch animates its thumb** over 150 ms. With the OS reduce-motion setting on, the thumb jumps to its position instead.
- **TextArea height** is `rows` x line height plus vertical padding, used as a minimum height.
- **Required fields** show the "(required)" marker next to the label, and it is part of the accessible name. With no form, an empty required field turns invalid, with "This field is required.", when a text field loses focus, when a select closes without a choice, or when a toggle is turned back off. A radio group has no blur: set `isInvalid` after your own submit and the required text appears by itself. An invalid field without `errorMessage` always shows text ("This value is not valid." when nothing more specific applies).
- **iOS RadioGroup:** the group is not an accessible element on iOS (it would hide the radios from VoiceOver) and iOS has no radiogroup trait, so the group label is not announced there; each radio carries the description and error as its hint instead. Android (TalkBack) reads "radio group" and the hint on the group.
- **ToastRegion mounts at the app root and takes `insets`.** It is an absolutely positioned layer, so render it once near the root. Pass `insets={{ top, bottom }}` from your safe-area values to keep it clear of the notch and home indicator (the library has no safe-area dependency). `toast()` and `createToastQueue()` work the same as on web, including before a region has mounted.
- **Toast options match web:** `toast({ title, description, tone, action, timeout, dismissible })`. `timeout` is in milliseconds (default 5000); `timeout: 0` disables auto-dismiss, and a toast with an `action` never auto-dismisses. `dismissible` (default `true`) shows the close button; with `false`, a `timeout: 0` toast without an action is removed only by `toast.close(id)`, using the id that `toast()` returns.
- **Toast timers pause under a screen reader and on press.** While VoiceOver or TalkBack is on, auto-dismiss is paused (WCAG 2.2.1); a finger held on a toast pauses every timer until release. A new toast is announced.
- **Modal and MenuOverlay run on one native overlay.** Android back always closes them (as Escape does on web), including an `alertdialog`; a scrim press closes only a dismissable `dialog`. After closing, the screen reader is asked to focus the trigger again. `aria-describedby` is accepted with no effect.
- **Overlay motion follows the look** (a short drop for Playful, a slide for Soft) and is instant with the OS reduce-motion setting. Swiss's web clip-path wipe is a fade on native.
- **Tabs and DateStrip have no arrow-key navigation**; they are touch-first. DateStrip weekday names depend on the JS engine's `Intl` (check them on Android Hermes).
- **Carousel swipes** (a paged scroll) on native; web has buttons only. Reduce motion jumps instead of scrolling, and a button press announces "Slide n of m".
- **Table scrolls horizontally with 120 px minimum columns.** Rows are mapped, not virtualised, so keep tables small. A sortable header is a button whose accessibility value reads "sorted ascending", "sorted descending" or "not sorted", and each row reads out as "Column: value".
- **Charts are one image for screen readers.** React Native has no table semantics, so a chart reads as a single element whose label is the title followed by every row of its data and the total (`"Sales. Label Jan: Value 3; Label Feb: Value 5. Total 8."`). `hideTitle` hides only the caption: the title stays in that label. Tooltips appear on tap (there is no hover), and tapping the same bar or slice again hides them. A chart draws at 320 px until it is laid out, then at its real width.
- **AudioPlayer is UI only.** Native has no audio engine, so `src` and `children` have no effect. Drive the player from your audio library with `playing`, `currentTime`, `duration`, `onPlayingChange` and `onSeek` (for example from `expo-audio`'s player status; the library does not depend on it). Without a usable `duration` the total reads `--:--` and the scrubber does not seek. The scrubber is one adjustable element: swiping up or down seeks by 5 seconds. The same five props exist on web, where the `<audio>` element stays the source of truth and the callbacks fire.
- **Decorations size from `style` and fill their parent.** Give each a sized box. `Stamp` is 128 px by default. Shape `spin`, Stamp `spin` and KineticRule loop with the library's animation clock and stay still with the OS reduce-motion setting.
- **Pattern `grain` is a fixed dot field**, not SVG turbulence, which `react-native-svg` does not implement. It is the same every time.
