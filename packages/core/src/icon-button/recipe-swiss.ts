import type { BoxStyle, HoverStyle, Recipe } from "../recipe/types.ts";
import { ICON_BUTTON_SIZES } from "./sizes.ts";
import type { IconButtonSize, IconButtonVariant } from "./types.ts";

type Options = { variant: IconButtonVariant; size: IconButtonSize; disabled: boolean };

const VARIANT: Record<IconButtonVariant, { box: BoxStyle; hover: HoverStyle }> = {
  solid: { box: { bg: "ink", fg: "paperWhite" }, hover: { bg: "charcoal" } },
  outline: {
    box: { bg: "transparent", fg: "ink", border: { width: 1, color: "ink" } },
    hover: { bg: "ink", fg: "paperWhite" },
  },
};

/** Swiss icon button: a circle (the pill exception), colour-only transitions, no hover when disabled. */
export function iconButtonSwissRecipe(o: Options): Recipe<"root"> {
  const { box, hover } = VARIANT[o.variant];
  return {
    root: {
      box: {
        layout: "inlineCenter",
        shrink0: true,
        radius: "full",
        font: "grotesk",
        weight: "normal",
        ...ICON_BUTTON_SIZES[o.size],
        ...box,
      },
      ...(o.disabled ? {} : { hover }),
      motion: "colors",
      dim: o.disabled,
      focusRing: true,
    },
  };
}
