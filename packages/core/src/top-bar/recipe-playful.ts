import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "brand" | "meta" | "action";

/** Playful site header: ruled cells in an ink-ruled bar. */
export function topBarPlayfulRecipe(): Recipe<Slots> {
  return {
    root: {
      box: { layout: "row", align: "stretch", borderSide: "bottom", border: { width: 2, color: "ink" }, bg: "paper", fg: "ink" },
      focusRing: false,
    },
    brand: { box: { layout: "row", align: "center", px: 4, py: 3, font: "display", weight: "bold" }, focusRing: false },
    meta: { box: { px: 4, py: 3, font: "body", text: "label11", uppercase: true, tracking: "label" }, focusRing: false },
    action: { box: { layout: "row", align: "center", mlAuto: true, px: 4, py: 2 }, focusRing: false },
  };
}
