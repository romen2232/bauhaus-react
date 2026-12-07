import type { BoxStyle, HoverStyle, Recipe } from "../recipe/types.ts";
import { ICON_BUTTON_SIZES } from "./sizes.ts";
import type { IconButtonSize, IconButtonVariant } from "./types.ts";

type Options = { variant: IconButtonVariant; size: IconButtonSize; disabled: boolean };

const VARIANT: Record<IconButtonVariant, { box: BoxStyle; hover: HoverStyle }> = {
  solid: { box: { bg: "charcoal", fg: "paper" }, hover: { darken: "neutral" } },
  outline: { box: { bg: "sand", fg: "ink" }, hover: { darken: "sand" } },
};

/** Soft round icon button: tonal fill, no border. A disabled button takes no hover step. */
export function iconButtonSoftRecipe(o: Options): Recipe<"root"> {
  const { box, hover } = VARIANT[o.variant];
  return {
    root: {
      box: { layout: "inlineCenter", shrink0: true, radius: "full", ...ICON_BUTTON_SIZES[o.size], ...box },
      ...(o.disabled ? {} : { hover }),
      motion: "colors",
      dim: o.disabled,
      focusRing: true,
    },
  };
}
