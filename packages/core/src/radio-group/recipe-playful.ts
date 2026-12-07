import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import { INVALID_CONTROL } from "../field/parts.ts";
import { radioGroupSlots } from "./parts.ts";
import type { RadioGroupRecipe } from "./types.ts";

/** Playful radio group: an ink-ringed round circle that fills with `color` and shows a dot when selected. */
export function radioGroupPlayfulRecipe({ color }: { color: FillColor }): RadioGroupRecipe {
  return radioGroupSlots(
    "playful",
    {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "full", border: { width: 2, color: "ink" }, bg: "paperWhite" },
      on: { checked: { bg: color, fg: TEXT_ON[color] }, invalid: INVALID_CONTROL.playful },
      focusRing: false,
    },
    { box: { font: "body", text: "base", fg: "ink" }, focusRing: false },
  );
}
