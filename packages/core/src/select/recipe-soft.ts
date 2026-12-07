import { textFieldSoftRecipe } from "../text-field/recipe-soft.ts";
import { selectSlot, selectSlots } from "./recipe-parts.ts";
import type { SelectRecipe } from "./types.ts";

/** Soft select: its text field's sand pill, with a borderless rounded sand popover and a charcoal focused option. */
export function selectSoftRecipe(): SelectRecipe {
  return selectSlots("soft", {
    field: textFieldSoftRecipe(),
    popover: selectSlot({ radius: "soft", bg: "sand", p: 1 }),
    value: selectSlot({}, { on: { placeholder: { fg: "charcoal", fgMix: "softPlaceholder" } } }),
    option: selectSlot(
      { layout: "row", align: "center", justify: "between", radius: "full", px: 4, py: 2, font: "body", text: "sm", fg: "ink" },
      { on: { focused: { bg: "charcoal", fg: "paper" }, disabled: { opacity: 50 } } },
    ),
    empty: selectSlot({ px: 4, py: 2, font: "body", text: "sm", fg: "charcoal" }),
  });
}
