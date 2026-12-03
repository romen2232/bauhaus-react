import type { DateStripRecipe } from "./types.ts";

/** Swiss day strip: quiet labels and an ink underline for the selected day. */
export function dateStripSwissRecipe(): DateStripRecipe {
  return {
    root: { box: { layout: "row", gap: 2, p: 1.5 }, focusRing: false },
    day: {
      box: {
        layout: "column",
        align: "center",
        gap: 1,
        minW: 14,
        px: 3,
        pt: 3,
        pb: 2,
        border: { width: 1, color: "transparent" },
        borderSide: "bottom",
        fg: "mutedText",
      },
      hover: { fg: "ink" },
      motion: "colors",
      on: { selected: { border: { width: 1, color: "ink" }, fg: "ink" }, disabled: { opacity: 50 } },
      focusRing: false,
    },
    weekday: { box: { font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label" }, focusRing: false },
    number: { box: { font: "grotesk", text: "3xl", weight: "normal", tracking: "display", leading: "none", tabular: true }, focusRing: false },
  };
}
