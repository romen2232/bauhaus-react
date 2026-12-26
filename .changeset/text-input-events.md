---
"bauhaus-react": minor
"bauhaus-react-native": minor
---

Text fields gain `onSubmit` (Enter), `onBlur`, `inputMode="numeric"` and `autoCapitalize="none"`. Text areas gain `onBlur`, `inputMode` and `autoCapitalize`.

Native single-line fields drop Android's default vertical padding, so a swipe that starts on one scrolls the page.

The native focus outline is drawn around the input, so Android keeps the text's padding while focused.

Long checkbox, switch and radio labels wrap, and a crowded bottom bar fits its labels instead of pushing items off screen.

Web text fields let keys reach parent elements, so Escape, Enter and shortcuts work around them.

Native focus and invalid outlines follow the input's corners, so Soft pill fields and text areas are no longer outlined square.
