import { describe, expect, it } from "vitest";
import { chipPlayfulRecipe } from "./recipe-playful.ts";
import { chipSoftRecipe } from "./recipe-soft.ts";
import { chipSwissRecipe } from "./recipe-swiss.ts";

describe("chip recipes", () => {
  it("return a root and a decorative icon slot in every look", () => {
    for (const r of [chipPlayfulRecipe(), chipSoftRecipe(), chipSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["icon", "root"]);
      expect(r.icon.box).toMatchObject({ layout: "inlineCenter", size: 3.5 });
    }
  });

  it("fills Playful with ink and Soft with charcoal, and outlines Swiss", () => {
    expect(chipPlayfulRecipe().root.box).toMatchObject({ bg: "ink", fg: "paper", radius: "full", weight: "semibold" });
    expect(chipSoftRecipe().root.box).toMatchObject({ bg: "charcoal", fg: "paper", radius: "full", weight: "normal" });
    expect(chipSwissRecipe().root.box).toMatchObject({ border: { width: 1, color: "ink" }, fg: "ink" });
    expect(chipSwissRecipe().root.box.bg).toBeUndefined();
  });
});
