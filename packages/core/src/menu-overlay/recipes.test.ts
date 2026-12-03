import { describe, expect, it } from "vitest";
import { MENU_CLOSE_LABEL } from "./constants.ts";
import { menuOverlayPlayfulRecipe } from "./recipe-playful.ts";
import { menuOverlaySoftRecipe } from "./recipe-soft.ts";
import { menuOverlaySwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", menuOverlayPlayfulRecipe],
  ["soft", menuOverlaySoftRecipe],
  ["swiss", menuOverlaySwissRecipe],
] as const;

describe("menu overlay recipes", () => {
  it.each(looks)("%s defines every slot and marks the current link", (_look, recipe) => {
    const r = recipe();
    for (const slot of ["trigger", "overlay", "panel", "close", "list", "item", "link", "secondary"]) expect(slot in r).toBe(true);
    expect(r.link.current).toBeDefined();
  });
  it("Playful rules the list and each item with 2px ink", () => {
    const r = menuOverlayPlayfulRecipe();
    expect(r.list.box.border).toEqual({ width: 2, color: "ink" });
    expect(r.item.box.border).toEqual({ width: 2, color: "ink" });
  });
  it("Soft separates links by space, not rules", () => {
    const r = menuOverlaySoftRecipe();
    expect(r.list.box.border).toBeUndefined();
    expect(r.list.box.gap).toBe(2);
  });
  it("Swiss marks the current link with an underline", () => {
    expect(menuOverlaySwissRecipe().link.current).toEqual({ fg: "ink", underline: true });
  });
  it("labels the close button", () => {
    expect(MENU_CLOSE_LABEL).toBe("Close menu");
  });
});
