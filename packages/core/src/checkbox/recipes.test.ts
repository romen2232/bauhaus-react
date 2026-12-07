import { SOFT_TONE_TEXT_ON, TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { SOFT_TONE_FILL } from "../toggle/tone.ts";
import { CHECKBOX_DEFAULTS } from "./defaults.ts";
import { CHECKBOX_GLYPH } from "./glyph.ts";
import { checkboxPlayfulRecipe } from "./recipe-playful.ts";
import { checkboxSoftRecipe } from "./recipe-soft.ts";
import { checkboxSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", () => checkboxPlayfulRecipe(CHECKBOX_DEFAULTS.playful)],
  ["soft", () => checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft)],
  ["swiss", () => checkboxSwissRecipe()],
] as const;

describe("checkbox recipes", () => {
  it("has the glyphs for checked and indeterminate", () => {
    expect(CHECKBOX_GLYPH).toEqual({ selected: "✓", indeterminate: "—" });
  });

  it("defaults to an ink fill in Playful and a neutral tone in Soft", () => {
    expect(CHECKBOX_DEFAULTS).toEqual({ playful: { tone: "ink" }, soft: { tone: "neutral" } });
  });

  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "button", "box", "indicator"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s never styles an error message in red text", (look, recipe) => {
    // Soft sets no colour: the message takes the ground's.
    expect(recipe().error.box.fg).toBe(look === "soft" ? undefined : "ink");
  });

  it.each(looks)("%s dims the whole control when disabled and groups its parts under the button", (_look, recipe) => {
    expect(recipe().button.group).toBe(true);
    expect(recipe().button.on?.disabled?.opacity).toBe(50);
    expect(recipe().root.group).toBeFalsy();
  });

  it("gives Playful and Soft a red error marker and Swiss none (its accent rides on the invalid box)", () => {
    expect(checkboxPlayfulRecipe(CHECKBOX_DEFAULTS.playful).errorMarker.box.bg).toBe("red");
    expect(checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft).errorMarker.box.bg).toBe("red");
    expect(checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft).errorMarker.box.radius).toBe("full");
    const swiss = checkboxSwissRecipe();
    expect(swiss.errorMarker.box.bg).toBeUndefined();
    expect(swiss.box.on?.invalid?.border).toEqual({ width: 1, color: "accent" });
    expect(checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft).box.on?.invalid?.ring).toEqual({ width: 2, color: "red" });
    expect(checkboxPlayfulRecipe(CHECKBOX_DEFAULTS.playful).box.on?.invalid?.border).toEqual({ width: 2, color: "red" });
    expect(swiss.optionLabel.box).toEqual({ font: "grotesk", text: "base", fg: "ink" });
  });

  it("Soft unchecked box has a 1px charcoal outline on sand", () => {
    const { box } = checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft);
    expect(box.box.border).toEqual({ width: 1, color: "charcoal" });
    expect(box.box.bg).toBe("sand");
  });

  it("Playful checked box fills with the colour and the text colour that passes on it", () => {
    expect(checkboxPlayfulRecipe({ tone: "yellow" }).box.on?.checked).toEqual({ bg: "yellow", fg: TEXT_ON.yellow });
    expect(checkboxPlayfulRecipe({ tone: "blue" }).box.on?.checked).toEqual({ bg: "blue", fg: TEXT_ON.blue });
  });

  it.each(["red", "yellow", "blue", "navy", "sky", "pink", "orange", "ink", "paper"] as const)("Playful %s checked box fills with the colour and its readable text (was PLAYFUL_CHECKED)", (tone) => {
    expect(checkboxPlayfulRecipe({ tone }).box.on?.checked).toEqual({ bg: tone, fg: TEXT_ON[tone] });
  });

  it.each(["red", "yellow", "blue", "neutral"] as const)("Soft %s checked box fills with the tone and its readable text (was SOFT_CHECKED)", (tone) => {
    expect(checkboxSoftRecipe({ tone }).box.on?.checked).toEqual({ bg: SOFT_TONE_FILL[tone], fg: SOFT_TONE_TEXT_ON[tone] });
  });

  it("Soft checked box fills with the tone, neutral being charcoal", () => {
    expect(checkboxSoftRecipe({ tone: "red" }).box.on?.checked).toEqual({ bg: "red", fg: SOFT_TONE_TEXT_ON.red });
    expect(checkboxSoftRecipe({ tone: "neutral" }).box.on?.checked).toEqual({ bg: "charcoal", fg: SOFT_TONE_TEXT_ON.neutral });
  });

  it("Swiss checked box turns ink with white text", () => {
    expect(checkboxSwissRecipe().box.on?.checked).toEqual({ bg: "ink", fg: "paperWhite" });
  });
});
