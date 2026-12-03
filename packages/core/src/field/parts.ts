import type { Recipe } from "../recipe/types.ts";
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
        : { font: "display", text: "sm", weight: "normal", fg: "charcoal" },
    ),
    required: required({ font: "body", text: "xs", weight: "normal", fg: "mutedText" }),
    description: slot({ font: "body", text: "sm", fg: "mutedText" }),
    error: slot({ layout: "row", align: "start", gap: 2, font: "body", text: "sm", fg: "ink" }),
    errorMarker: slot(playful ? { mt: 1, size: 3, shrink0: true, bg: "red" } : { mt: 1.5, size: 2, shrink0: true, radius: "full", bg: "red" }),
  };
}

/**
 * The field parts of a toggle control (Checkbox, Switch). Its root is not a `group` (the button row is),
 * and Swiss lays its error out as a row with an accent square, unlike the plain Swiss text field error.
 */
export function toggleFieldPartsRecipe(look: Look): FieldSlotRecipes {
  const parts = textFieldPartsRecipe(look);
  const root = { box: { layout: "column" as const, gap: 2 }, focusRing: false };
  if (look !== "swiss") return { ...parts, root };
  return {
    ...parts,
    root,
    error: slot({ layout: "row", align: "start", gap: 2, font: "grotesk", text: "sm", fg: "ink" }),
    errorMarker: slot({ mt: 1.5, size: 2, shrink0: true, bg: "accent" }),
  };
}
