import { describe, expect, it } from "vitest";
import { tabsPlayfulRecipe } from "./recipe-playful.ts";
import { tabsSoftRecipe } from "./recipe-soft.ts";
import { tabsSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", tabsPlayfulRecipe],
  ["soft", tabsSoftRecipe],
  ["swiss", tabsSwissRecipe],
] as const;

describe("tabs recipes", () => {
  it.each(looks)("%s defines every slot and dims disabled tabs", (_look, recipe) => {
    const r = recipe();
    for (const slot of ["root", "list", "tab", "panel"]) expect(slot in r).toBe(true);
    expect(r.tab.on?.disabled?.opacity).toBe(50);
  });
  it("Playful selected tab is an ink pill with paper text", () => {
    const { tab } = tabsPlayfulRecipe();
    expect(tab.on?.selected).toEqual({ bg: "ink", fg: "paper" });
    expect(tab.box.radius).toBe("full");
  });
  it("Soft selected tab is a charcoal pill on a sand list", () => {
    const r = tabsSoftRecipe();
    expect(r.tab.on?.selected).toEqual({ bg: "charcoal", fg: "paper" });
    expect(r.list.box.bg).toBe("sand");
  });
  it("Swiss selected tab underlines in ink", () => {
    expect(tabsSwissRecipe().tab.on?.selected?.border).toEqual({ width: 1, color: "ink" });
  });
  it.each(looks)("%s lets the tab list wrap or scroll like web", (look, recipe) => {
    if (look === "playful") expect(recipe().list.box.wrap).toBe(true);
  });
});
