import type { BoxStyle, HoverStyle, SlotRecipe } from "../recipe/types.ts";
import { BUTTON_SIZES } from "./sizes.ts";
import type { ButtonSwissOwnProps } from "./types.ts";

type Options = Required<Pick<ButtonSwissOwnProps, "variant" | "size">> & { disabled: boolean };

const LOOK: Record<Options["variant"], { box: BoxStyle; hover: HoverStyle }> = {
  solid: { box: { bg: "ink", fg: "paperWhite" }, hover: { bg: "charcoal" } },
  outline: {
    box: { bg: "transparent", fg: "ink", border: { width: 1, color: "ink" } },
    hover: { bg: "ink", fg: "paperWhite" },
  },
  color: { box: { bg: "accent", fg: "ink" }, hover: { bg: "ink", fg: "paperWhite" } },
};

/** Swiss button: square geometry (pill only at `sm`), colour-only transitions, no hover when disabled. */
export function buttonSwissRecipe(o: Options): { root: SlotRecipe } {
  const { box, hover } = LOOK[o.variant];
  return {
    root: {
      box: {
        layout: "inlineCenter",
        gap: 2,
        ...BUTTON_SIZES[o.size],
        ...(o.size === "sm" ? { radius: "full" as const } : {}),
        font: "grotesk",
        weight: "normal",
        uppercase: true,
        tracking: "label",
        ...box,
      },
      ...(o.disabled ? {} : { hover }),
      motion: "colors",
      dim: o.disabled,
      focusRing: true,
    },
  };
}
