import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "tag" | "initial" | "title" | "description" | "media" | "arrow";

/** Playful project card: full-bleed colour with a giant initial; hover lifts it onto a large hard shadow. */
export function projectCardPlayfulRecipe(o: { color: FillColor }): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", gap: 3, minH: 96, p: 6, radius: "none", bg: o.color, fg: TEXT_ON[o.color] },
      lift: "large",
      focusRing: true,
    },
    tag: { box: { self: "start" }, focusRing: false },
    initial: { box: { font: "display", text: "8xl", weight: "extrabold", leading: "none" }, focusRing: false },
    title: { box: { font: "display", text: "xl", weight: "bold", uppercase: true }, focusRing: false },
    description: { box: { font: "body", text: "sm" }, focusRing: false },
    media: { box: { layout: "row", grow: true, align: "center", justify: "center" }, focusRing: false },
    arrow: { box: { mtAuto: true, text: "2xl" }, focusRing: false },
  };
}
