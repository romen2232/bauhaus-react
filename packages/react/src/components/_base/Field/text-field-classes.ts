import { PLACEHOLDER_FG, PLACEHOLDER_FG_MIX } from "../../../adapter/class-map.js";
import type { SlotRecipe, TextAreaRecipe, TextFieldRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import type { TextAreaBaseClasses } from "../TextArea/TextAreaBase.js";
import type { TextFieldBaseClasses } from "../TextField/TextFieldBase.js";

type Look = "playful" | "soft" | "swiss";

// Web-only literals a recipe cannot express: the browser cursor, the focus ring, the focus shadow and
// the invalid marker bar (a pseudo-element; native draws the recipe's `bar` slot instead).
const CURSOR = "data-[disabled]:cursor-not-allowed";
const INPUT_LITERALS: Record<Look, string> = {
  playful: `data-[focused]:shadow-bh-hard ${CURSOR} ${RAC_FOCUS}`,
  soft: `${CURSOR} ${RAC_FOCUS}`,
  swiss: `${CURSOR} ${RAC_FOCUS}`,
};
// The Swiss recipe's bottom border is the rule; `border-0` clears the other three sides. It must come
// first: the textarea's cn() lets a later `border-0` swallow an earlier `border-b`.
const INPUT_RESET: Record<Look, string> = { playful: "", soft: "", swiss: "border-0" };
export const CONTROL_LITERALS: Record<Look, string> = {
  playful: "before:absolute before:inset-y-0 before:left-0 before:hidden before:w-1 before:bg-bh-red group-data-[invalid]:before:block",
  soft: "",
  swiss: "",
};
// A textarea grows. Playful and Swiss inherit the input's fixed height from their old class strings and
// reset it with `h-auto`; Soft never had one.
const TEXTAREA_HEIGHT: Record<Look, string> = { playful: "h-auto", soft: "", swiss: "h-auto" };

const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(" ");

/** The input surface: the recipe through `toClassName`, the placeholder colour and the look's web-only literals. A Select trigger reuses it. */
export const inputClass = (look: Look, slot: SlotRecipe, extra?: string) => {
  const { placeholder, ...on } = slot.on ?? {};
  return join(INPUT_RESET[look], toClassName({ ...slot, on }), placeholder?.fgMix ? PLACEHOLDER_FG_MIX[placeholder.fgMix] : placeholder?.fg && PLACEHOLDER_FG[placeholder.fg], INPUT_LITERALS[look], extra);
};

const partClasses = (r: TextFieldRecipe | TextAreaRecipe) => ({
  root: toClassName(r.root),
  label: toClassName(r.label),
  required: toClassName(r.required),
  description: toClassName(r.description),
  error: toClassName(r.error),
  errorMarker: toClassName(r.errorMarker),
});

/** Class strings for a text field skin: every recipe slot through `toClassName`, plus the web-only literals. */
export function textFieldClasses(look: Look, r: TextFieldRecipe): TextFieldBaseClasses {
  return { ...partClasses(r), control: join(toClassName(r.control), CONTROL_LITERALS[look]), input: inputClass(look, r.input) };
}

/** Class strings for a text area skin. */
export function textAreaClasses(look: Look, r: TextAreaRecipe): TextAreaBaseClasses {
  return { ...partClasses(r), control: join(toClassName(r.control), CONTROL_LITERALS[look]), textarea: inputClass(look, r.textarea, TEXTAREA_HEIGHT[look]) };
}
