import { describe, expect, it } from "vitest";
import { topBarPlayfulRecipe } from "./recipe-playful.ts";
import { topBarSoftRecipe } from "./recipe-soft.ts";
import { topBarSwissRecipe } from "./recipe-swiss.ts";

describe("top bar recipes", () => {
  it("return the same slots in every look", () => {
    for (const r of [topBarPlayfulRecipe(), topBarSoftRecipe(), topBarSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["action", "brand", "meta", "root"]);
    }
  });

  it("rules the Playful and Swiss bars along the bottom and leaves Soft ruleless with a rounded bottom", () => {
    expect(topBarPlayfulRecipe().root.box).toMatchObject({ borderSide: "bottom", border: { width: 2, color: "ink" } });
    expect(topBarSwissRecipe().root.box).toMatchObject({ borderSide: "bottom", border: { width: 1, color: "rule" } });
    expect(topBarSoftRecipe().root.box).toMatchObject({ radius: "soft", radiusSide: "bottom" });
    expect(topBarSoftRecipe().root.box.border).toBeUndefined();
  });

  it("pushes the action to the end", () => {
    for (const r of [topBarPlayfulRecipe(), topBarSoftRecipe(), topBarSwissRecipe()]) expect(r.action.box.mlAuto).toBe(true);
  });
});
