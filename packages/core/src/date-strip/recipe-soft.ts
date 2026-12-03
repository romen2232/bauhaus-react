import type { DateStripRecipe } from "./types.ts";

/** Soft day strip: rounded sand tiles with light numerals; the selected day turns charcoal. */
export function dateStripSoftRecipe(): DateStripRecipe {
  return {
    // p 1.5 leaves room for the focus ring inside the scrolling root.
    root: { box: { layout: "row", gap: 2, p: 1.5 }, focusRing: false },
    day: {
      box: { layout: "column", align: "center", gap: 1, minW: 16, px: 3, py: 4, radius: "soft", bg: "sand", fg: "ink" },
      hover: { darken: "sand" },
      on: { selected: { bg: "charcoal", fg: "paper" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    weekday: { box: { font: "body", text: "xs" }, focusRing: false },
    number: { box: { font: "display", text: "3xl", weight: "light", leading: "none", tabular: true }, focusRing: false },
  };
}
