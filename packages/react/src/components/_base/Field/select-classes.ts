import type { SelectRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import type { SelectBaseClasses } from "../Select/SelectBase.js";
import { CONTROL_LITERALS, inputClass } from "./text-field-classes.js";

type Look = "playful" | "soft" | "swiss";

// Web-only literals a recipe cannot express: the popover's trigger-width floor and enter/exit fade (the
// `data-entering`/`data-exiting` attributes come from the base), the per-look fade duration, the trigger's
// text alignment, and the listbox's scroll cap and focus ring (the listbox only takes focus itself when empty).
const POPOVER = "min-w-(--trigger-width) motion-safe:transition-opacity data-[entering]:opacity-0 data-[exiting]:opacity-0";
const POPOVER_MOTION: Record<Look, string> = {
  playful: "motion-safe:duration-150 motion-safe:ease-out",
  soft: "motion-safe:duration-200",
  swiss: "motion-safe:duration-200",
};
const LISTBOX = `max-h-64 overflow-auto ${RAC_FOCUS}`;
const OPTION_LITERALS = `data-[disabled]:cursor-not-allowed ${RAC_FOCUS}`;
// The trigger never emits `data-invalid`; the root group does. The recipe's Swiss invalid rule is applied
// here as a `group-data-[invalid]:` literal, so its other states keep reading the trigger's own attributes.
const SWISS_INVALID = "group-data-[invalid]:border-bh-accent";

const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(" ");

/** Class strings for a select skin: every recipe slot through `toClassName`, plus the web-only literals. */
export function selectClasses(look: Look, r: SelectRecipe): SelectBaseClasses {
  const { invalid, ...on } = r.trigger.on ?? {};
  return {
    root: toClassName(r.root),
    label: toClassName(r.label),
    required: toClassName(r.required),
    description: toClassName(r.description),
    error: toClassName(r.error),
    errorMarker: toClassName(r.errorMarker),
    control: join(toClassName(r.control), CONTROL_LITERALS[look]),
    trigger: join(inputClass(look, { ...r.trigger, on }, "text-left"), invalid?.border?.color === "accent" && SWISS_INVALID),
    value: toClassName(r.value),
    chevron: toClassName(r.chevron),
    popover: join(toClassName(r.popover), POPOVER, POPOVER_MOTION[look]),
    listbox: join(toClassName(r.listbox), LISTBOX),
    option: join(toClassName(r.option), OPTION_LITERALS),
    check: toClassName(r.check),
    empty: toClassName(r.empty),
  };
}
