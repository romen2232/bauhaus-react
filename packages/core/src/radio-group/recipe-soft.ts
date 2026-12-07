import { SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { SoftTone } from "@bauhaus/tokens";
import { SOFT_TONE_FILL } from "../toggle/tone.ts";
import { INVALID_CONTROL } from "../field/parts.ts";
import { radioGroupSlots } from "./parts.ts";
import type { RadioGroupRecipe } from "./types.ts";

/** Soft radio group: a round sand circle with a 1px charcoal outline (WCAG 1.4.11) that fills with `tone` when selected. */
export function radioGroupSoftRecipe({ tone }: { tone: SoftTone }): RadioGroupRecipe {
  return radioGroupSlots(
    "soft",
    {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "full", border: { width: 1, color: "charcoal" }, bg: "sand" },
      on: { checked: { bg: SOFT_TONE_FILL[tone], fg: SOFT_TONE_TEXT_ON[tone] }, invalid: INVALID_CONTROL.soft },
      focusRing: false,
    },
    { box: { font: "body", text: "base", fg: "ink" }, focusRing: false },
  );
}
