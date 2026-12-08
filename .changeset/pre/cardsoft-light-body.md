---
"bauhaus-react": minor
"bauhaus-react-native": minor
---

`CardSoft` is restyled to meet WCAG AA with any content. The body and footer are now a paper surface with ink text inside a 1px charcoal outline, so nested controls (a neutral switch, a selected date, field descriptions) keep their light-ground contrast with no override. The header is a solid charcoal block with paper text, paper focus rings on web, and one decorative red circle on its trailing top corner, hidden from assistive technology; a card without a header shows a thin charcoal band instead. A linked card turns white with an ink outline on hover (web) or while pressed (native), instead of darkening. Remove any `bg-bh-paper text-bh-ink` or focus-ring overrides you added to keep controls readable inside the card.
