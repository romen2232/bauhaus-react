import type { DateStripRecipe } from "./types.ts";

/** Playful day strip: sharp paper tiles; the selected day turns yellow with an ink border. */
export function dateStripPlayfulRecipe(): DateStripRecipe {
  return {
    root: { box: { layout: "row", gap: 2 }, focusRing: false },
    day: {
      box: { layout: "column", align: "center", gap: 1, minW: 14, px: 3, py: 3, radius: "none", border: { width: 2, color: "transparent" }, bg: "paper", fg: "ink" },
      hover: { border: "ink" },
      on: { selected: { border: { width: 2, color: "ink" }, bg: "yellow" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    weekday: { box: { font: "body", text: "label11", uppercase: true, tracking: "label" }, focusRing: false },
    number: { box: { font: "display", text: "2xl", weight: "extrabold", leading: "none", tabular: true }, focusRing: false },
  };
}
