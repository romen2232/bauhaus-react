import { textFieldSwissRecipe } from "../text-field/recipe-swiss.ts";
import { selectSlot, selectSlots } from "./recipe-parts.ts";
import type { SelectRecipe } from "./types.ts";

/** Swiss select: its text field's bottom rule (accent when invalid), with a square popover on a 1px rule. */
export function selectSwissRecipe(): SelectRecipe {
  return selectSlots("swiss", {
    field: textFieldSwissRecipe(),
    popover: selectSlot({ radius: "none", border: { width: 1, color: "rule" }, bg: "paperWhite" }),
    value: selectSlot({}, { on: { placeholder: { fg: "mutedText" } } }),
    option: selectSlot(
      { layout: "row", align: "center", justify: "between", px: 3, py: 2, font: "grotesk", text: "sm", fg: "mutedText" },
      { on: { focused: { fg: "ink" }, selected: { fg: "ink" }, disabled: { opacity: 50 } } },
    ),
    empty: selectSlot({ px: 3, py: 2, font: "grotesk", text: "sm", fg: "mutedText" }),
  });
}
