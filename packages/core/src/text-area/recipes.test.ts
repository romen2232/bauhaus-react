import { describe, expect, it } from "vitest";
import { textAreaPlayfulRecipe } from "./recipe-playful.ts";
import { textAreaSoftRecipe } from "./recipe-soft.ts";
import { textAreaSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", textAreaPlayfulRecipe],
  ["soft", textAreaSoftRecipe],
  ["swiss", textAreaSwissRecipe],
] as const;

describe("text area recipes", () => {
  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "control", "textarea", "error", "errorMarker"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s grows: a minimum height and vertical padding, no fixed height", (_look, recipe) => {
    expect(recipe().textarea.box).toMatchObject({ minH: 24, py: 3 });
    expect(recipe().textarea.box.h).toBeUndefined();
  });

  it("rounds the Soft textarea with the soft radius, not a pill", () => {
    expect(textAreaSoftRecipe().textarea.box.radius).toBe("soft");
  });
});
