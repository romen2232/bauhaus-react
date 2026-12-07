import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import { SOFT_TONE_FILL } from "../toggle/tone.ts";
import type { CheckboxRecipe } from "./types.ts";

/** Soft checkbox: a rounded sand box with a 1px charcoal outline (WCAG 1.4.11) that fills with `tone` when checked. */
export function checkboxSoftRecipe({ tone }: { tone: SoftTone }): CheckboxRecipe {
  return {
    ...toggleFieldPartsRecipe("soft"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    box: {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "softSm", border: { width: 1, color: "charcoal" }, bg: "sand" },
      on: { checked: { bg: SOFT_TONE_FILL[tone], fg: SOFT_TONE_TEXT_ON[tone] }, invalid: INVALID_CONTROL.soft },
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("soft"),
    indicator: { box: { font: "body", text: "base", weight: "bold", leading: "none" }, focusRing: false },
  };
}
