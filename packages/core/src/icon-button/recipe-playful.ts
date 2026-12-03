import type { BoxStyle, Recipe } from "../recipe/types.ts";
import { ICON_BUTTON_SIZES } from "./sizes.ts";
import type { IconButtonSize, IconButtonVariant } from "./types.ts";

type Options = { variant: IconButtonVariant; size: IconButtonSize; disabled: boolean };

const VARIANT: Record<IconButtonVariant, BoxStyle> = {
  solid: { bg: "ink", fg: "paper" },
  outline: { bg: "transparent", fg: "ink", border: { width: 2, color: "ink" } },
};

/** Playful round icon button: lifts on hover (no press-in), dims when disabled. */
export function iconButtonPlayfulRecipe(o: Options): Recipe<"root"> {
  return {
    root: {
      box: { layout: "inlineCenter", shrink0: true, radius: "full", ...ICON_BUTTON_SIZES[o.size], ...VARIANT[o.variant] },
      lift: o.disabled ? false : "hover",
      dim: o.disabled,
      focusRing: true,
    },
  };
}
