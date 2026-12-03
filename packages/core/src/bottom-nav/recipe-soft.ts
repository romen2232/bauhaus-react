import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "list" | "item" | "link" | "icon" | "label";

/** Soft bottom bar: rounded charcoal, the current destination in paper with a yellow dot. */
export function bottomNavSoftRecipe(): Recipe<Slots> {
  return {
    root: { box: { radius: "full", bg: "charcoal" }, focusRing: false },
    list: { box: { layout: "row", align: "center", justify: "around", px: 2, py: 1 }, focusRing: false },
    item: { box: {}, focusRing: false },
    link: {
      box: { layout: "column", align: "center", gap: 1, minW: 11, position: "relative", px: 3, pt: 2, pb: 3, radius: "full", fg: "muted" },
      hover: { fg: "paper" },
      // The dot is always yellow: the only tone that keeps 3:1 against the charcoal bar (red 2.4, blue 1.7).
      current: { fg: "paper", dot: "yellow" },
      motion: "colors",
      focusRing: true,
    },
    icon: { box: { text: "xl", leading: "none" }, focusRing: false },
    label: { box: { font: "body", text: "label11" }, focusRing: false },
  };
}
