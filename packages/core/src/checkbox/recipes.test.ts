import { SOFT_TONE_TEXT_ON, TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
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
    expect(CHECKBOX_DEFAULTS).toEqual({ playful: { color: "ink" }, soft: { tone: "neutral" } });
  });

  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "button", "box", "indicator"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s never styles an error message in red text", (_look, recipe) => {
    expect(recipe().error.box.fg).toBe("ink");
  });

  it.each(looks)("%s dims the whole control when disabled and groups its parts under the button", (_look, recipe) => {
    expect(recipe().button.group).toBe(true);
    expect(recipe().button.on?.disabled?.opacity).toBe(50);
    expect(recipe().root.group).toBeFalsy();
  });

  it("gives Playful and Soft a red error marker and Swiss an accent square next to a flex error", () => {
    expect(checkboxPlayfulRecipe(CHECKBOX_DEFAULTS.playful).errorMarker.box.bg).toBe("red");
    expect(checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft).errorMarker.box.bg).toBe("red");
    expect(checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft).errorMarker.box.radius).toBe("full");
    const swiss = checkboxSwissRecipe();
    expect(swiss.errorMarker.box.bg).toBe("accent");
    expect(swiss.errorMarker.box.radius).toBeUndefined();
    expect(swiss.error.box.layout).toBe("row");
  });

  it("Soft unchecked box has a 1px charcoal outline on sand", () => {
    const { box } = checkboxSoftRecipe(CHECKBOX_DEFAULTS.soft);
    expect(box.box.border).toEqual({ width: 1, color: "charcoal" });
    expect(box.box.bg).toBe("sand");
  });

  it("Playful checked box fills with the colour and the text colour that passes on it", () => {
    expect(checkboxPlayfulRecipe({ color: "yellow" }).box.on?.checked).toEqual({ bg: "yellow", fg: TEXT_ON.yellow });
    expect(checkboxPlayfulRecipe({ color: "blue" }).box.on?.checked).toEqual({ bg: "blue", fg: TEXT_ON.blue });
  });

  it("Soft checked box fills with the tone, neutral being charcoal", () => {
    expect(checkboxSoftRecipe({ tone: "red" }).box.on?.checked).toEqual({ bg: "red", fg: SOFT_TONE_TEXT_ON.red });
    expect(checkboxSoftRecipe({ tone: "neutral" }).box.on?.checked).toEqual({ bg: "charcoal", fg: SOFT_TONE_TEXT_ON.neutral });
  });

  it("Swiss checked box turns ink with white text", () => {
    expect(checkboxSwissRecipe().box.on?.checked).toEqual({ bg: "ink", fg: "paperWhite" });
  });
});
