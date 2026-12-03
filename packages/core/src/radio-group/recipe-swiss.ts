import { radioGroupSlots } from "./parts.ts";
import type { RadioGroupRecipe } from "./types.ts";

/** Swiss radio group: a round hairline ring that turns solid ink (a square one would read as a checkbox). */
export function radioGroupSwissRecipe(): RadioGroupRecipe {
  return radioGroupSlots(
    "swiss",
    {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "full", border: { width: 1, color: "ink" }, bg: "transparent" },
      on: { checked: { bg: "ink", fg: "paperWhite" } },
      motion: "colors",
      focusRing: false,
    },
    { box: { font: "grotesk", text: "base", fg: "ink" }, focusRing: false },
  );
}
