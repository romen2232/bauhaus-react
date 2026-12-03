import type { TableRecipe } from "./types.ts";

const none = { box: {}, focusRing: false } as const;

/** Playful table: framed on the hard shadow, a yellow header row and 2px ink row rules. */
export function tablePlayfulRecipe(): TableRecipe {
  return {
    wrapper: { box: { border: { width: 2, color: "ink" }, bg: "paperWhite" }, shadow: "hard", focusRing: false },
    table: { box: { w: "full", font: "body", text: "sm", fg: "ink" }, focusRing: false },
    column: {
      box: { bg: "yellow", border: { width: 2, color: "ink" }, borderSide: "bottom", px: 4, py: 3, textAlign: "start", font: "display", text: "xs", weight: "black", uppercase: true, tracking: "label", fg: "ink" },
      focusRing: false,
    },
    columnSorted: none,
    sortIcon: { box: { ms: 2 }, focusRing: false },
    row: { box: { border: { width: 2, color: "ink" }, borderSide: "bottom" }, at: { last: { border: { width: 0 } } }, focusRing: false },
    rowActionable: { box: {}, hover: { bg: "paper" }, focusRing: false },
    cell: { box: { px: 4, py: 3 }, focusRing: false },
    rowHeaderCell: { box: { font: "display", weight: "black" }, focusRing: false },
    alignEnd: { box: { textAlign: "end", tabular: true }, focusRing: false },
    empty: { box: { p: 6, textAlign: "center", font: "body" }, focusRing: false },
  };
}
