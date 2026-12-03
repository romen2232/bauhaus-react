import type { TableRecipe } from "./types.ts";

/** Swiss table: no frame, a 1px ink header rule, 1px hairline row rules and tabular numerals. */
export function tableSwissRecipe(): TableRecipe {
  return {
    wrapper: { box: { bg: "transparent" }, focusRing: false },
    table: { box: { w: "full", font: "grotesk", text: "sm", weight: "normal", fg: "ink" }, focusRing: false },
    column: {
      box: { border: { width: 1, color: "ink" }, borderSide: "bottom", px: 4, pt: 3, pb: 2, textAlign: "start", fg: "mutedText", font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label" },
      motion: "colors",
      focusRing: false,
    },
    columnSorted: { box: { fg: "ink" }, focusRing: false },
    sortIcon: { box: { ms: 2 }, focusRing: false },
    row: { box: { border: { width: 1, color: "rule" }, borderSide: "bottom" }, focusRing: false },
    rowActionable: { box: {}, hover: { bg: "rule", alpha: 50 }, focusRing: false },
    cell: { box: { px: 4, py: 3 }, focusRing: false },
    rowHeaderCell: { box: {}, focusRing: false },
    alignEnd: { box: { textAlign: "end", tabular: true }, focusRing: false },
    empty: { box: { p: 6, textAlign: "center", fg: "mutedText" }, focusRing: false },
  };
}
