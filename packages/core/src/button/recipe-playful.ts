import { TEXT_ON } from "@bauhaus/tokens";
import type { BoxStyle, SlotRecipe } from "../recipe/types.ts";
import { BUTTON_SIZES } from "./sizes.ts";
import type { ButtonPlayfulOwnProps } from "./types.ts";

type Options = Required<Pick<ButtonPlayfulOwnProps, "variant" | "color" | "size">> & { disabled: boolean };

const VARIANT_BOX = (o: Options): BoxStyle => {
  if (o.variant === "solid") return { bg: "ink", fg: "paper" };
  if (o.variant === "outline") return { bg: "transparent", fg: "ink", border: { width: 2, color: "ink" } };
  return { bg: o.color, fg: TEXT_ON[o.color], border: { width: 2, color: "ink" } };
};

/** Playful pill: hard-shadow lift on hover/press, dimmed (no lift) when disabled. */
export function buttonPlayfulRecipe(o: Options): { root: SlotRecipe } {
  return {
    root: {
      box: {
        layout: "inlineCenter",
        gap: 2,
        ...BUTTON_SIZES[o.size],
        radius: "full",
        font: "display",
        weight: "bold",
        uppercase: true,
        tracking: "wide",
        ...VARIANT_BOX(o),
      },
      lift: !o.disabled,
      dim: o.disabled,
      focusRing: true,
    },
  };
}
