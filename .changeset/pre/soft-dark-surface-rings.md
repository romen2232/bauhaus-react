---
"bauhaus-react": patch
"bauhaus-react-native": patch
---

Switches, checkboxes and radios on a charcoal Soft surface (the `CardSoft` header, `FooterSoft`) now show a paper focus ring on web; they kept an invisible ink ring before. Surfaces set the ring colour through an inherited `--bh-ring` variable, so a `CardSoft` placed inside `FooterSoft` keeps ink rings in its paper body and footer, while a linked `CardSoft` there gets a paper ring around itself. `CardSoft` header text now wraps anywhere on web, so a long URL or single word never runs under the decorative circle (native text already breaks long words).
