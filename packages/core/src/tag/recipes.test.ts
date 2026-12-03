import { SOFT_TONE_TEXT_ON, TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { TAG_DEFAULTS } from "./defaults.ts";
import { tagPlayfulRecipe } from "./recipe-playful.ts";
import { tagSoftRecipe } from "./recipe-soft.ts";
import { tagSwissRecipe } from "./recipe-swiss.ts";

describe("TAG_DEFAULTS", () => {
  it("matches the 0.7 web defaults", () => {
    expect(TAG_DEFAULTS).toEqual({ playful: { color: "yellow" }, soft: { tone: "neutral" } });
  });
});

describe("tagPlayfulRecipe", () => {
  it("is a sharp label filled with the color and a contrasting text", () => {
    expect(tagPlayfulRecipe({ color: "yellow" }).root.box).toMatchObject({ bg: "yellow", fg: "ink", radius: "none" });
    expect(tagPlayfulRecipe({ color: "ink" }).root.box.fg).toBe(TEXT_ON.ink);
    expect(tagPlayfulRecipe({ color: "navy" }).root.box.fg).toBe("paper");
  });
});

describe("tagSoftRecipe", () => {
  it("is a pill; neutral is charcoal and text contrasts", () => {
    const box = tagSoftRecipe({ tone: "neutral" }).root.box;
    expect(box).toMatchObject({ bg: "charcoal", fg: SOFT_TONE_TEXT_ON.neutral, radius: "full" });
    expect(tagSoftRecipe({ tone: "red" }).root.box).toMatchObject({ bg: "red", fg: "ink" });
  });
});

describe("tagSwissRecipe", () => {
  it("is an outlined label with no fill", () => {
    const box = tagSwissRecipe().root.box;
    expect(box).toMatchObject({ border: { width: 1, color: "ink" }, fg: "ink" });
    expect(box.bg).toBeUndefined();
  });
});
