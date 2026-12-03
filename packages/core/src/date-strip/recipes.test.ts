import { describe, expect, it } from "vitest";
import { dateStripPlayfulRecipe } from "./recipe-playful.ts";
import { dateStripSoftRecipe } from "./recipe-soft.ts";
import { dateStripSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", dateStripPlayfulRecipe],
  ["soft", dateStripSoftRecipe],
  ["swiss", dateStripSwissRecipe],
] as const;

describe("date strip recipes", () => {
  it.each(looks)("%s defines every slot and dims disabled days", (_look, recipe) => {
    const r = recipe();
    for (const slot of ["root", "day", "weekday", "number"]) expect(slot in r).toBe(true);
    expect(r.day.on?.disabled?.opacity).toBe(50);
  });
  it("Playful selected day is yellow with an ink border", () => {
    expect(dateStripPlayfulRecipe().day.on?.selected).toEqual({ border: { width: 2, color: "ink" }, bg: "yellow" });
  });
  it("Soft selected day is charcoal with paper text", () => {
    expect(dateStripSoftRecipe().day.on?.selected).toEqual({ bg: "charcoal", fg: "paper" });
  });
  it("Swiss selected day is an ink underline", () => {
    expect(dateStripSwissRecipe().day.on?.selected?.border).toEqual({ width: 1, color: "ink" });
  });
  it.each(looks)("%s sets numerals in tabular figures", (_look, recipe) => {
    expect(recipe().number.box.tabular).toBe(true);
  });
});
