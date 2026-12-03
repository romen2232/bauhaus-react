import { textFieldPlayfulRecipe } from "../text-field/recipe-playful.ts";
import { selectSlot, selectSlots } from "./recipe-parts.ts";
import type { SelectRecipe } from "./types.ts";

/** Playful select: its text field's ink box, with a hard-shadowed ink-bordered popover and a yellow focused option. */
export function selectPlayfulRecipe(): SelectRecipe {
  return selectSlots("playful", {
    field: textFieldPlayfulRecipe(),
    popover: { box: { border: { width: 2, color: "ink" }, bg: "paperWhite" }, shadow: "hard", focusRing: false },
    value: selectSlot({}, { on: { placeholder: { fg: "mutedText" } } }),
    option: selectSlot(
      { layout: "row", align: "center", justify: "between", px: 4, py: 2, font: "body", text: "sm", fg: "ink" },
      { on: { focused: { bg: "yellow" }, disabled: { opacity: 50 } } },
    ),
    empty: selectSlot({ px: 4, py: 2, font: "body", text: "sm", fg: "mutedText" }),
  });
}
