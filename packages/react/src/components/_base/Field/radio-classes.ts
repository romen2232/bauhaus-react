import type { RadioGroupRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { BOX_FOCUS } from "../../../lib/styles.js";
import type { RadioGroupBaseClasses } from "../RadioGroup/RadioGroupBase.js";

// Web-only literals a recipe cannot express: the browser cursor, the circle's focus outline (the focused element is
// the radio's label, so the circle reads its `group`), and the dot's display toggle and currentColor paint
// (native draws the dot only while selected, in the circle's text colour).
const CURSOR = "data-[disabled]:cursor-not-allowed";
const DOT = "hidden bg-current data-[checked]:block";

const join = (...parts: string[]) => parts.filter(Boolean).join(" ");

/** Class strings for a radio group skin: every recipe slot through `toClassName`, plus the web-only literals. */
export function radioGroupClasses(r: RadioGroupRecipe): RadioGroupBaseClasses {
  return {
    root: toClassName(r.root),
    label: toClassName(r.label),
    required: toClassName(r.required),
    description: toClassName(r.description),
    error: toClassName(r.error),
    errorMarker: toClassName(r.errorMarker),
    options: toClassName(r.options),
    radio: join(toClassName(r.radio), CURSOR),
    circle: join(toClassName(r.circle), BOX_FOCUS),
    dot: join(toClassName(r.dot), DOT),
    optionLabel: toClassName(r.optionLabel),
  };
}
