import type { TextToken } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";
import type { ArrowLinkDirection, ArrowLinkSize } from "./types.ts";

const SIZE_TEXT: Record<ArrowLinkSize, TextToken> = { sm: "sm", md: "lg", lg: "3xl", hero: "6xl" };

/**
 * Text link with a directional arrow. `wide` is for native, which has no `md:` breakpoint:
 * the hero steps up to 8xl. Web leaves it off and adds `md:text-8xl` as a literal.
 * `direction` only picks the glyph and the web nudge, so it does not change the recipe.
 */
export function arrowLinkRecipe(o: { size: ArrowLinkSize; direction: ArrowLinkDirection; wide?: boolean }): Recipe<"root" | "arrow"> {
  const hero = o.size === "hero";
  return {
    root: {
      box: {
        layout: "inline",
        gapEm: 0.25,
        font: "display",
        weight: "bold",
        fg: "ink",
        text: hero && o.wide ? "8xl" : SIZE_TEXT[o.size],
        ...(hero ? { tracking: "tight" as const } : {}),
      },
      hover: { underline: { offset: 4 } },
      group: true,
      focusRing: true,
    },
    arrow: { box: { layout: "inlineBlock" }, motion: "transform", focusRing: false },
  };
}
