import { describe, expect, it } from "vitest";
import { footerColumns } from "./columns.ts";
import { footerPlayfulRecipe } from "./recipe-playful.ts";
import { footerSoftRecipe } from "./recipe-soft.ts";
import { footerSwissRecipe } from "./recipe-swiss.ts";

describe("footerColumns", () => {
  it("clamps the column count to 1..6", () => {
    expect(footerColumns(0)).toBe(1);
    expect(footerColumns(-2)).toBe(1);
    expect(footerColumns(3)).toBe(3);
    expect(footerColumns(6)).toBe(6);
    expect(footerColumns(8)).toBe(6);
  });
});

describe("footer recipes", () => {
  it("return the same slots in every look", () => {
    for (const r of [footerPlayfulRecipe(), footerSoftRecipe(), footerSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["bottom", "column", "grid", "root"]);
    }
  });

  it("draws hairlines on the Playful and Swiss grid only", () => {
    expect(footerPlayfulRecipe().grid.box.border).toEqual({ width: 1, color: "rule" });
    expect(footerSwissRecipe().grid.box.border).toEqual({ width: 1, color: "rule" });
    expect(footerSoftRecipe().grid.box.border).toBeUndefined();
    expect(footerSoftRecipe().grid.box.gap).toBe(6);
  });

  it("rounds the Soft panel at the top", () => {
    expect(footerSoftRecipe().root.box).toMatchObject({ bg: "charcoal", fg: "paper", radius: "soft", radiusSide: "top" });
  });
});
