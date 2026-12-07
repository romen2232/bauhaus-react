import type { CheckboxRecipe, FieldSlotRecipes, SwitchRecipe } from "@bauhaus/core";
import { groupInvalid, toClassName, withoutInvalid } from "../../../adapter/to-class-name.js";
import { BOX_FOCUS } from "../../../lib/styles.js";
import type { CheckboxBaseClasses } from "../Checkbox/CheckboxBase.js";
import type { SwitchBaseClasses } from "../Switch/SwitchBase.js";

type Look = "playful" | "soft" | "swiss";

// Web-only literals a recipe cannot express: the browser cursor, the focus outline (the focused element is
// the label, so the box reads its `group`) and the thumb's easing.
const CURSOR = "data-[disabled]:cursor-not-allowed";
const THUMB_MOTION = "motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out";
// Soft and Swiss thumbs keep the 0.7 margin trick (`ml-auto`), so their recipes' native `translateX` is not emitted on web.
const THUMB_MARGINS = "data-[checked]:ml-auto data-[checked]:mr-1";

const join = (...parts: (string | undefined | false)[]) => parts.filter(Boolean).join(" ");

const partClasses = (r: FieldSlotRecipes) => ({
  root: toClassName(r.root),
  label: toClassName(r.label),
  required: toClassName(r.required),
  description: toClassName(r.description),
  error: toClassName(r.error),
  errorMarker: toClassName(r.errorMarker),
});

/** Class strings for a checkbox skin: every recipe slot through `toClassName`, plus the web-only literals. */
export function checkboxClasses(r: CheckboxRecipe): CheckboxBaseClasses {
  return {
    ...partClasses(r),
    optionLabel: toClassName(r.optionLabel),
    button: join(toClassName(r.button), CURSOR),
    box: join(toClassName(withoutInvalid(r.box)), groupInvalid(r.box), BOX_FOCUS),
    indicator: toClassName(r.indicator),
  };
}

/** Class strings for a switch skin. */
export function switchClasses(look: Look, r: SwitchRecipe): SwitchBaseClasses {
  const { translateX: _travel, ...checked } = r.thumb.on?.checked ?? {};
  const thumb = look === "playful" ? toClassName(r.thumb) : toClassName({ ...r.thumb, on: { ...r.thumb.on, checked } });
  return {
    ...partClasses(r),
    optionLabel: toClassName(r.optionLabel),
    button: join(toClassName(r.button), CURSOR),
    track: join(toClassName(withoutInvalid(r.track)), groupInvalid(r.track), BOX_FOCUS),
    thumb: join(thumb, look === "playful" ? THUMB_MOTION : THUMB_MARGINS),
  };
}
