import type { Recipe, SlotRecipe, StateStyle } from "../recipe/types.ts";
import type { FieldSlotRecipes } from "./types.ts";

type Look = "playful" | "soft" | "swiss";

const slot = (box: Recipe<"x">["x"]["box"]) => ({ box, focusRing: false });

/**
 * The label, help text and error slots a text-like field shares in every look.
 * Swiss draws no error marker and no flex row: its error is plain text.
 */
export function textFieldPartsRecipe(look: Look): FieldSlotRecipes {
  const root = { group: true, box: { layout: "column" as const, gap: 2 }, focusRing: false };
  const required = (box: Recipe<"x">["x"]["box"]) => slot({ ml: 1, uppercase: false, tracking: "normal", ...box });
  if (look === "swiss") {
    return {
      root,
      label: slot({ font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label", fg: "mutedText" }),
      required: required({}),
      description: slot({ font: "grotesk", text: "sm", fg: "mutedText" }),
      error: slot({ font: "grotesk", text: "sm", fg: "ink" }),
      errorMarker: slot({}),
    };
  }
  const playful = look === "playful";
  return {
    root,
    label: slot(
      playful
        ? { font: "display", text: "sm", weight: "black", uppercase: true, tracking: "wide", fg: "ink" }
        : { font: "display", text: "sm", weight: "normal" },
    ),
    required: required({ font: "body", text: "xs", weight: "normal", fg: "mutedText" }),
    description: slot({ font: "body", text: "sm", fg: "mutedText" }),
    error: slot({ layout: "row", align: "start", gap: 2, font: "body", text: "sm", ...(playful ? { fg: "ink" as const } : {}) }),
    errorMarker: slot(playful ? { mt: 1, size: 3, shrink0: true, bg: "red" } : { mt: 1.5, size: 2, shrink0: true, radius: "full", bg: "red" }),
  };
}

/**
 * The field parts of a toggle control (Checkbox, Switch). Its root is not a `group` (the button row is).
 * Swiss draws no error marker: its one accent per field rides on the invalid control instead.
 */
export function toggleFieldPartsRecipe(look: Look): FieldSlotRecipes {
  return { ...textFieldPartsRecipe(look), root: { box: { layout: "column" as const, gap: 2 }, focusRing: false } };
}

/**
 * The option text of a checkbox, switch or radio: body size, the same in every control of a look.
 * Soft sets no colour (nor on its field label and error): they take the ground's, so they stay readable
 * on a charcoal surface (such as a CardSoft header) as well as on sand or paper.
 */
export function optionLabelRecipe(look: Look): SlotRecipe {
  return { box: { font: look === "swiss" ? "grotesk" : "body", text: "base", ...(look === "soft" ? {} : { fg: "ink" as const }) }, focusRing: false };
}

/**
 * What an invalid toggle control shows, read from the toggle's `group` (web) or its own state (native):
 * a red border (Playful), a red ring (Soft) or an accent border (Swiss).
 */
export const INVALID_CONTROL = {
  playful: { border: { width: 2, color: "red" } },
  soft: { ring: { width: 2, color: "red" } },
  swiss: { border: { width: 1, color: "accent" } },
} as const satisfies Record<Look, StateStyle>;
