import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

/** Playful tag: sharp, solid fill, contrast-safe text. */
export function tagPlayfulRecipe(o: { tone: FillColor }): Recipe<"root"> {
  return {
    root: {
      box: {
        self: "start",
        px: 2,
        py: 1,
        radius: "none",
        bg: o.tone,
        fg: TEXT_ON[o.tone],
        font: "body",
        weight: "semibold",
        text: "label11",
        uppercase: true,
        tracking: "label",
      },
      focusRing: false,
    },
  };
}
