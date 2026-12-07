import { describe, expect, it } from "vitest";
import { selectPlayfulRecipe } from "./recipe-playful.ts";
import { selectSoftRecipe } from "./recipe-soft.ts";
import { selectSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", selectPlayfulRecipe],
  ["soft", selectSoftRecipe],
  ["swiss", selectSwissRecipe],
] as const;

describe("select recipes", () => {
  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "control", "trigger", "value", "chevron", "popover", "listbox", "option", "check", "empty"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s never styles an error message in red text", (look, recipe) => {
    // Soft sets no colour: the message takes the ground's.
    expect(recipe().error.box.fg).toBe(look === "soft" ? undefined : "ink");
  });

  it.each(looks)("%s lays the trigger out as a row with the chevron at the end", (_look, recipe) => {
    expect(recipe().trigger.box).toMatchObject({ layout: "row", align: "center", justify: "between", h: 11, w: "full" });
    expect(recipe().chevron.box.shrink0).toBe(true);
  });

  it.each(looks)("%s dims a disabled trigger and colours the placeholder value", (_look, recipe) => {
    expect(recipe().trigger.on?.disabled?.opacity).toBe(50);
    expect(recipe().value.on?.placeholder?.fg).toBeDefined();
  });

  it("reuses the look's text field surface for the trigger", () => {
    expect(selectPlayfulRecipe().trigger.box).toMatchObject({ radius: "none", border: { width: 2, color: "ink" }, bg: "paperWhite" });
    expect(selectSoftRecipe().trigger.box).toMatchObject({ radius: "full", border: { width: 1, color: "charcoal" }, bg: "sand" });
    expect(selectSwissRecipe().trigger.box).toMatchObject({ radius: "none", borderSide: "bottom", border: { width: 1, color: "ink" }, bg: "transparent" });
  });

  it("turns the Swiss trigger rule to the accent when invalid, and Playful keeps its ink border", () => {
    expect(selectSwissRecipe().trigger.on?.invalid?.border).toEqual({ width: 1, color: "accent" });
    expect(selectPlayfulRecipe().trigger.on?.invalid).toBeUndefined();
  });

  it("shows the Playful invalid bar and no bar in the other looks", () => {
    expect(selectPlayfulRecipe().bar?.box).toMatchObject({ bg: "red", hidden: true });
    expect(selectSoftRecipe().bar).toBeUndefined();
    expect(selectSwissRecipe().bar).toBeUndefined();
  });

  it("gives Playful a hard-shadowed bordered popover", () => {
    const { popover } = selectPlayfulRecipe();
    expect(popover.shadow).toBe("hard");
    expect(popover.box.border).toEqual({ width: 2, color: "ink" });
  });

  it("gives Soft a borderless, shadowless rounded sand popover", () => {
    const { popover } = selectSoftRecipe();
    expect(popover.box.border).toBeUndefined();
    expect(popover.shadow).toBeUndefined();
    expect(popover.box).toMatchObject({ radius: "soft", bg: "sand" });
  });

  it("gives Swiss a square popover with a 1px rule and no shadow", () => {
    const { popover } = selectSwissRecipe();
    expect(popover.box.border).toEqual({ width: 1, color: "rule" });
    expect(popover.shadow).toBeUndefined();
    expect(popover.box.radius).toBe("none");
  });

  it("highlights the focused option per look and never uses yellow text", () => {
    expect(selectPlayfulRecipe().option.on?.focused).toEqual({ bg: "yellow" });
    expect(selectSoftRecipe().option.on?.focused).toEqual({ bg: "charcoal", fg: "paper" });
    expect(selectSwissRecipe().option.on?.focused).toEqual({ fg: "ink" });
    expect(selectSwissRecipe().option.on?.selected).toEqual({ fg: "ink" });
    for (const [, recipe] of looks) {
      for (const slot of Object.values(recipe())) expect(slot.box.fg).not.toBe("yellow");
    }
  });

  it("avoids muted text on sand in Soft", () => {
    expect(selectSoftRecipe().empty.box.fg).toBe("charcoal");
    expect(selectSoftRecipe().value.on?.placeholder?.fg).toBe("charcoal");
  });

  it("keeps the Swiss trigger and options free of the accent except the invalid rule", () => {
    expect(selectSwissRecipe().option.on).not.toHaveProperty("invalid");
    expect(selectSwissRecipe().option.box.fg).toBe("mutedText");
  });

  it("dims a disabled option in every look", () => {
    for (const [, recipe] of looks) expect(recipe().option.on?.disabled?.opacity).toBe(50);
  });

  it("gives Playful and Soft a red error marker and Swiss none", () => {
    expect(selectPlayfulRecipe().errorMarker.box.bg).toBe("red");
    expect(selectSoftRecipe().errorMarker.box.radius).toBe("full");
    expect(selectSwissRecipe().errorMarker.box.bg).toBeUndefined();
  });
});
