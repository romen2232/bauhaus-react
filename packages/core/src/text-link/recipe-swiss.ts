import type { Recipe } from "../recipe/types.ts";

/** Swiss link: a thin offset underline at rest that thickens on hover. */
export function textLinkSwissRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: { layout: "inline", gap: 2, font: "grotesk", weight: "normal", fg: "ink", underline: { thickness: 1, offset: 4 } },
      hover: { decoration: { thickness: 2 } },
      motion: "colors",
      focusRing: true,
    },
    arrow: { box: {}, focusRing: false },
  };
}
