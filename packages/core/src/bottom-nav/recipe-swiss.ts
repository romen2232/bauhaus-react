import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "list" | "item" | "link" | "icon" | "label";

/** Swiss bottom navigation: an ink top rule marks the current destination. */
export function bottomNavSwissRecipe(): Recipe<Slots> {
  return {
    root: { box: { borderSide: "top", border: { width: 1, color: "rule" }, bg: "paperWhite" }, focusRing: false },
    list: { box: { layout: "row", align: "center", justify: "around", px: 2 }, focusRing: false },
    item: { box: {}, focusRing: false },
    link: {
      box: {
        mtNegPx: true, layout: "column", align: "center", gap: 1, minW: 11, borderSide: "top", border: { width: 1, color: "transparent" },
        px: 3, pt: 2, pb: 3, fg: "mutedText",
      },
      hover: { fg: "ink" },
      current: { fg: "ink", border: { width: 1, color: "ink" } },
      motion: "colors",
      focusRing: true,
    },
    icon: { box: { text: "xl", leading: "none" }, focusRing: false },
    label: { box: { font: "grotesk", weight: "normal", text: "label11", uppercase: true, tracking: "label" }, focusRing: false },
  };
}
