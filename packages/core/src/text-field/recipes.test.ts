import { describe, expect, it } from "vitest";
import { textFieldPlayfulRecipe } from "./recipe-playful.ts";
import { textFieldSoftRecipe } from "./recipe-soft.ts";
import { textFieldSwissRecipe } from "./recipe-swiss.ts";
import { textFieldPartsRecipe } from "../field/parts.ts";

const looks = [
  ["playful", textFieldPlayfulRecipe],
  ["soft", textFieldSoftRecipe],
  ["swiss", textFieldSwissRecipe],
] as const;

describe("text field recipes", () => {
  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "control", "input", "error", "errorMarker"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s never styles an error message in red text", (look, recipe) => {
    // Soft sets no colour: the message takes the ground's.
    const fg = recipe().error.box.fg;
    expect(fg).toBe(look === "soft" ? undefined : "ink");
  });

  it("gives Playful and Soft a red error marker and Swiss none", () => {
    expect(textFieldPlayfulRecipe().errorMarker.box.bg).toBe("red");
    expect(textFieldSoftRecipe().errorMarker.box.bg).toBe("red");
    expect(textFieldSwissRecipe().errorMarker.box.bg).toBeUndefined();
  });

  it("turns the Swiss rule to the accent when invalid and keeps the Playful ink border", () => {
    expect(textFieldSwissRecipe().input.on?.invalid?.border).toEqual({ width: 1, color: "accent" });
    expect(textFieldPlayfulRecipe().input.on?.invalid).toBeUndefined();
  });

  it("dims a disabled input and colours its placeholder in every look", () => {
    for (const [, recipe] of looks) {
      expect(recipe().input.on?.disabled?.opacity).toBe(50);
      expect(recipe().input.on?.placeholder?.fg).toBeDefined();
    }
  });

  it("shows the Playful invalid bar and no bar in the other looks", () => {
    expect(textFieldPlayfulRecipe().bar?.box).toMatchObject({ bg: "red", hidden: true });
    expect(textFieldSoftRecipe().bar).toBeUndefined();
    expect(textFieldSwissRecipe().bar).toBeUndefined();
  });

  it("keeps the Soft input a pill with a 1px charcoal outline", () => {
    expect(textFieldSoftRecipe().input.box).toMatchObject({ radius: "full", border: { width: 1, color: "charcoal" } });
  });
});

describe("textFieldPartsRecipe", () => {
  it("makes the required marker un-uppercased so it reads as plain text", () => {
    for (const look of ["playful", "soft", "swiss"] as const) {
      expect(textFieldPartsRecipe(look).required.box.uppercase).toBe(false);
    }
  });
});
