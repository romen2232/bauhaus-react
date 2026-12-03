import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "grid" | "column" | "bottom";

/** Soft footer: a rounded charcoal panel; columns separated by space, not rules. */
export function footerSoftRecipe(): Recipe<Slots> {
  return {
    root: { box: { radius: "soft", radiusSide: "top", bg: "charcoal", fg: "paper" }, focusRing: false },
    grid: { box: { gap: 6, p: 6 }, focusRing: false },
    column: { box: { font: "body", text: "sm" }, focusRing: false },
    bottom: { box: { px: 6, pb: 6, font: "body", text: "xs", fg: "muted" }, focusRing: false },
  };
}
