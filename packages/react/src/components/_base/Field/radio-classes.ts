import type { RadioGroupRecipe } from "@bauhaus/core";
import { groupInvalid, toClassName, withoutInvalid } from "../../../adapter/to-class-name.js";
import { BOX_FOCUS } from "../../../lib/styles.js";
import type { RadioGroupBaseClasses } from "../RadioGroup/RadioGroupBase.js";

// Web-only literals a recipe cannot express: the browser cursor, the circle's focus outline (the focused element is
// the radio's label, so the circle reads its `group`), and the dot's display toggle and currentColor paint
// (native draws the dot only while selected, in the circle's text colour).
const CURSOR = "data-[disabled]:cursor-not-allowed";
const DOT = "hidden bg-current data-[checked]:block";
// Swiss draws its invalid rule on the option list with a pseudo-element, so the rule appears without shifting layout.
const RULE_LEFT = "before:absolute before:inset-y-0 before:left-0 before:w-px group-data-[invalid]:before:bg-bh-accent";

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
    options: join(toClassName(r.options), r.options.on?.invalid?.ruleLeft === "accent" ? RULE_LEFT : ""),
    radio: join(toClassName(r.radio), CURSOR),
    circle: join(toClassName(withoutInvalid(r.circle)), groupInvalid(r.circle), BOX_FOCUS),
    dot: join(toClassName(r.dot), DOT),
    optionLabel: toClassName(r.optionLabel),
  };
}
