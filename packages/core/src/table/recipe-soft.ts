import type { TableRecipe } from "./types.ts";

/** Soft table: rows on a sand panel, alternate rows lightened, no rules. */
export function tableSoftRecipe(): TableRecipe {
  return {
    wrapper: { box: { radius: "soft", bg: "sand", p: 2 }, focusRing: false },
    table: { box: { w: "full", font: "body", text: "sm", fg: "ink" }, focusRing: false },
    column: { box: { px: 4, py: 3, textAlign: "start", font: "display", text: "sm", weight: "normal", fg: "charcoal" }, focusRing: false },
    columnSorted: { box: { fg: "ink" }, focusRing: false },
    sortIcon: { box: { ms: 2 }, focusRing: false },
    row: { box: {}, at: { odd: { bg: "paper", alpha: 50 } }, focusRing: false },
    rowActionable: { box: {}, hover: { bg: "paper", alpha: 80 }, focusRing: false },
    cell: { box: { px: 4, py: 3 }, focusRing: false },
    rowHeaderCell: { box: { font: "display" }, focusRing: false },
    alignEnd: { box: { textAlign: "end", tabular: true }, focusRing: false },
    empty: { box: { p: 6, textAlign: "center", font: "body" }, focusRing: false },
  };
}
