import type { Recipe } from "../recipe/types.ts";

/** Swiss link: plain until hover, then a thin offset underline. */
export function textLinkSwissRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: { layout: "inline", gap: 2, font: "grotesk", weight: "normal", fg: "ink" },
      hover: { underline: { thickness: 1, offset: 4 } },
      motion: "colors",
      focusRing: true,
    },
    arrow: { box: {}, focusRing: false },
  };
}
