import { describe, expect, it } from "vitest";
import { bottomNavPlayfulRecipe } from "./recipe-playful.ts";
import { bottomNavSoftRecipe } from "./recipe-soft.ts";
import { bottomNavSwissRecipe } from "./recipe-swiss.ts";

describe("bottom nav recipes", () => {
  it("return the same slots in every look", () => {
    for (const r of [bottomNavPlayfulRecipe(), bottomNavSoftRecipe(), bottomNavSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["icon", "item", "label", "link", "list", "root"]);
    }
  });

  it("marks the Soft current item with a yellow dot", () => {
    expect(bottomNavSoftRecipe().link.current?.dot).toBe("yellow");
  });

  it("gives the Playful current item a yellow pill", () => {
    expect(bottomNavPlayfulRecipe().link.current).toEqual({ bg: "yellow", fg: "ink" });
  });

  it("adds a top border to the Swiss current item, with no lift", () => {
    const link = bottomNavSwissRecipe().link;
    expect(link.box.borderSide).toBe("top");
    expect(link.current?.border).toEqual({ width: 1, color: "ink" });
    expect(link.lift).toBeFalsy();
  });
});
