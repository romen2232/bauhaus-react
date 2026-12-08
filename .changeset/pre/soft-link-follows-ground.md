---
"bauhaus-react": patch
"bauhaus-react-native": patch
---

`TextLinkSoft` now takes the text colour of the surface it sits on instead of a fixed ink, so it is readable on charcoal surfaces such as the `CardSoft` header and `FooterSoft`. Its underline, its hover or pressed rule and (web) its focus ring follow the same colour; on a light ground with ink text it looks as before except that the faint underline is tinted with the text colour. Pass `text-bh-ink` (web) or a `style` colour (native) to keep a fixed one.
