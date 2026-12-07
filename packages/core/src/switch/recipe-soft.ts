import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import { SOFT_TONE_FILL } from "../toggle/tone.ts";
import type { SwitchRecipe } from "./types.ts";

/** Soft switch: a sand pill with a 1px charcoal outline (WCAG 1.4.11) that fills with `tone`; the thumb travels 22px. */
export function switchSoftRecipe({ tone }: { tone: SoftTone }): SwitchRecipe {
  return {
    ...toggleFieldPartsRecipe("soft"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    track: {
      box: { mt: 0.5, layout: "row", align: "center", shrink0: true, h: 7, w: 12, radius: "full", border: { width: 1, color: "charcoal" }, bg: "sand" },
      on: { checked: { bg: SOFT_TONE_FILL[tone], fg: SOFT_TONE_TEXT_ON[tone] }, invalid: INVALID_CONTROL.soft },
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("soft"),
    thumb: {
      box: { ml: 1, size: 4, radius: "full", border: { width: 1, color: "charcoal" }, bg: "charcoal" },
      on: { checked: { bg: "paper", translateX: 22 } },
      focusRing: false,
    },
  };
}
