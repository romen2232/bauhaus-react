import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "brand" | "meta" | "action";

/** Swiss site header: paper-white cells divided by hairlines. */
export function topBarSwissRecipe(): Recipe<Slots> {
  return {
    root: {
      box: { layout: "row", align: "stretch", borderSide: "bottom", border: { width: 1, color: "rule" }, bg: "paperWhite", fg: "ink" },
      focusRing: false,
    },
    brand: {
      box: { layout: "row", align: "center", px: 4, py: 3, font: "grotesk", weight: "normal", text: "xl", uppercase: true, tracking: "display" },
      focusRing: false,
    },
    meta: {
      box: { px: 4, py: 3, fg: "mutedText", font: "grotesk", weight: "normal", text: "label11", uppercase: true, tracking: "label" },
      focusRing: false,
    },
    action: { box: { layout: "row", align: "center", mlAuto: true, px: 4, py: 2 }, focusRing: false },
  };
}
