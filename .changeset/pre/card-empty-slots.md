---
"bauhaus-react": patch
"bauhaus-react-native": patch
---

Cards no longer draw an empty header or footer slot for `header={false}`, `header={null}` or an empty string (the same for `footer`), as produced by `header={show && title}`. `CardSoft` showed an empty charcoal block there; it now shows its thin band, like a card without a header.
