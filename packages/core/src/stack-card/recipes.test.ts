import { describe, expect, it } from "vitest";
import { stackCardPlayfulRecipe } from "./recipe-playful.ts";
import { stackCardSoftRecipe } from "./recipe-soft.ts";
import { stackCardSwissRecipe } from "./recipe-swiss.ts";

describe("stack card recipes", () => {
  it("return root, spine, body and action in every look", () => {
    for (const r of [stackCardPlayfulRecipe({ tone: "red" }), stackCardSoftRecipe({ tone: "red" }), stackCardSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["action", "body", "root", "spine"]);
    }
  });

  it("pins the Playful spine to the left edge, coloured", () => {
    const { spine } = stackCardPlayfulRecipe({ tone: "blue" });
    expect(spine.box.position).toEqual({ absolute: { top: 0, bottom: 0, left: 0 } });
    expect(spine.box).toMatchObject({ w: 2, bg: "blue" });
  });

  it("uses a tone spine in Soft and a 2px ink spine in Swiss, the accent only on request", () => {
    expect(stackCardSoftRecipe({ tone: "neutral" }).spine.box).toMatchObject({ w: 2, shrink0: true, bg: "charcoal", fg: "paper" });
    expect(stackCardSwissRecipe().spine.box).toMatchObject({ w: 0.5, bg: "ink", position: { absolute: { top: 0, bottom: 0, left: 0 } } });
    expect(stackCardSwissRecipe({ accent: true }).spine.box.bg).toBe("accent");
  });
});
