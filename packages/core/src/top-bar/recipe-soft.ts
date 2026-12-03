import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "brand" | "meta" | "action";

/** Soft site header: a tonal sand bar with a rounded bottom and no rules. */
export function topBarSoftRecipe(): Recipe<Slots> {
  return {
    root: {
      box: { layout: "row", align: "center", gap: 6, px: 6, py: 3, radius: "soft", radiusSide: "bottom", bg: "sand", fg: "ink" },
      focusRing: false,
    },
    brand: { box: { font: "display", text: "lg", weight: "normal" }, focusRing: false },
    meta: { box: { font: "body", text: "xs" }, focusRing: false },
    action: { box: { layout: "row", align: "center", mlAuto: true }, focusRing: false },
  };
}
