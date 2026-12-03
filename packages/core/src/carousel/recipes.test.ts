import { describe, expect, it } from "vitest";
import { carouselPlayfulRecipe } from "./recipe-playful.ts";
import { carouselSoftRecipe } from "./recipe-soft.ts";
import { carouselSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", carouselPlayfulRecipe],
  ["soft", carouselSoftRecipe],
  ["swiss", carouselSwissRecipe],
] as const;

describe("carousel recipes", () => {
  it.each(looks)("%s defines every slot and clips the viewport", (_look, recipe) => {
    const r = recipe();
    for (const slot of ["root", "viewport", "track", "slide", "controls", "pager"]) expect(slot in r).toBe(true);
    expect(r.viewport.box.overflowHidden).toBe(true);
  });
  it("Soft rounds the viewport and the slides", () => {
    const r = carouselSoftRecipe();
    expect(r.viewport.box.radius).toBe("soft");
    expect(r.slide.box.radius).toBe("soft");
  });
});
