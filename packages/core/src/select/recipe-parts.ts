import { textFieldPartsRecipe } from "../field/parts.ts";
import type { SlotRecipe } from "../recipe/types.ts";
import type { TextFieldRecipe } from "../text-field/types.ts";
import type { SelectRecipe } from "./types.ts";

type Look = "playful" | "soft" | "swiss";

const slot = (box: SlotRecipe["box"], more: Partial<SlotRecipe> = {}): SlotRecipe => ({ box, focusRing: false, ...more });

type Look3 = {
  /** The look's text field: the trigger reuses its input, the control its wrapper. */
  field: TextFieldRecipe;
  popover: SlotRecipe;
  value: SlotRecipe;
  option: SlotRecipe;
  empty: SlotRecipe;
};

/** The slots every look's select shares. The look supplies its popover, value colour, option and empty state. */
export function selectSlots(look: Look, p: Look3): SelectRecipe {
  const { input, control, bar } = p.field;
  return {
    ...textFieldPartsRecipe(look),
    control,
    ...(bar ? { bar } : {}),
    trigger: { ...input, box: { ...input.box, layout: "row", align: "center", justify: "between" } },
    value: p.value,
    chevron: slot({ ml: 2, shrink0: true }),
    popover: p.popover,
    listbox: slot({}),
    option: p.option,
    check: slot({ ml: 2 }),
    empty: p.empty,
  };
}

export { slot as selectSlot };
