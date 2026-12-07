import { textFieldPartsRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import type { SlotRecipe } from "../recipe/types.ts";
import type { RadioGroupRecipe } from "./types.ts";

type Look = "playful" | "soft" | "swiss";

/**
 * The slots every look's radio group shares. The look supplies its circle and option label.
 *
 * The root is the `group` (it carries `data-orientation`), and each radio is its own `group`.
 * An un-named `group-data-[invalid]` or `group-data-[disabled]` on a radio slot would match the
 * group root and leak to every radio, so radio slots read their own state (`onFrom: "self"`),
 * and the root must never emit `data-focus-visible` (the circle's focus ring reads its radio's).
 */
export function radioGroupSlots(look: Look, circle: SlotRecipe, optionLabel: SlotRecipe): RadioGroupRecipe {
  return {
    ...toggleFieldPartsRecipe(look),
    root: textFieldPartsRecipe(look).root,
    // Swiss keeps one accent per field: instead of tinting every circle, the option list gets a 1px accent
    // rule on its leading edge. Its padding is the same in both states, so nothing shifts.
    options: {
      box: { layout: "column", gap: 3, ...(look === "swiss" ? { position: "relative" as const, pl: 3 } : {}) },
      on: { horizontal: { layout: "row", wrap: true, gapX: 6 }, ...(look === "swiss" ? { invalid: { ruleLeft: "accent" as const } } : {}) },
      onFrom: "group",
      focusRing: false,
    },
    radio: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    circle,
    dot: { box: { size: 2.5, radius: "full" }, focusRing: false },
    optionLabel,
  };
}
