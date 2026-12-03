import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "list" | "item" | "link" | "icon" | "label";

/** Playful bottom bar: ink, with the current destination in a yellow pill. */
export function bottomNavPlayfulRecipe(): Recipe<Slots> {
  return {
    root: { box: { bg: "ink", fg: "paper" }, focusRing: false },
    list: { box: { layout: "row", align: "center", justify: "around", px: 2, py: 2 }, focusRing: false },
    item: { box: {}, focusRing: false },
    link: {
      box: { layout: "column", align: "center", gap: 1, minW: 11, px: 3, py: 2, radius: "full" },
      current: { bg: "yellow", fg: "ink" },
      focusRing: true,
    },
    icon: { box: { text: "xl", leading: "none" }, focusRing: false },
    label: { box: { font: "body", text: "label11", uppercase: true, tracking: "label" }, focusRing: false },
  };
}
