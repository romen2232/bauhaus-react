import type { SoftTone } from "@bauhaus/tokens";
import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { BoxStyle, HoverStyle, SlotRecipe } from "../recipe/types.ts";
import { BUTTON_SIZES } from "./sizes.ts";
import type { ButtonSoftOwnProps } from "./types.ts";

type Options = Required<Pick<ButtonSoftOwnProps, "variant" | "tone" | "size">> & { disabled: boolean };

const TONE_BG = { red: "red", yellow: "yellow", blue: "blue", neutral: "charcoal" } as const satisfies Record<
  SoftTone,
  string
>;

const look = (o: Options): { box: BoxStyle; hover: HoverStyle } => {
  if (o.variant === "solid") return { box: { bg: "charcoal", fg: "paper" }, hover: { darken: "neutral" } };
  if (o.variant === "outline") return { box: { bg: "sand", fg: "ink" }, hover: { darken: "sand" } };
  return { box: { bg: TONE_BG[o.tone], fg: SOFT_TONE_TEXT_ON[o.tone] }, hover: { darken: o.tone } };
};

/**
 * Soft pill: tonal fills, no borders, no movement. The hover step is kept when disabled, which
 * matches the 0.7 web output (flagged for 0.9).
 */
export function buttonSoftRecipe(o: Options): { root: SlotRecipe } {
  const { box, hover } = look(o);
  return {
    root: {
      box: {
        layout: "inlineCenter",
        gap: 2,
        ...BUTTON_SIZES[o.size],
        radius: "full",
        font: "display",
        weight: "normal",
        ...box,
      },
      hover,
      motion: "colors",
      dim: o.disabled,
      focusRing: true,
    },
  };
}
