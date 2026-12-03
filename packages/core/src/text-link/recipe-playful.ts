import type { Recipe } from "../recipe/types.ts";

/** Playful link: thick offset underline; the arrow is not underlined. */
export function textLinkPlayfulRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: { layout: "inline", gap: 2, font: "display", weight: "bold", fg: "ink", underline: { thickness: 2, offset: 4 } },
      focusRing: true,
    },
    arrow: { box: { noUnderline: true }, focusRing: false },
  };
}
