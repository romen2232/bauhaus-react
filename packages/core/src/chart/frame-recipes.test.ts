import { describe, expect, it } from "vitest";
import { chartFramePlayfulRecipe, chartMarksPlayful } from "./frame-recipe-playful.ts";
import { chartFrameSoftRecipe, chartMarksSoft } from "./frame-recipe-soft.ts";
import { chartFrameSwissRecipe, chartMarksSwiss } from "./frame-recipe-swiss.ts";

const SLOTS = ["root", "caption", "plot", "tooltip", "legend"] as const;

describe("chart frame recipes", () => {
  it.each([
    ["playful", chartFramePlayfulRecipe],
    ["soft", chartFrameSoftRecipe],
    ["swiss", chartFrameSwissRecipe],
  ] as const)("%s defines every slot", (_look, recipe) => {
    expect(Object.keys(recipe).sort()).toEqual([...SLOTS].sort());
  });

  it("only Swiss draws a grid", () => {
    expect(chartMarksPlayful.grid).toBeUndefined();
    expect(chartMarksSoft.grid).toBeUndefined();
    expect(chartMarksSwiss.grid).toEqual({ stroke: "rule", strokeWidth: 1 });
  });

  it("Swiss marks stay inside the Swiss palette", () => {
    const allowed = ["ink", "charcoal", "mutedText", "rule", "paperWhite", "accent", undefined];
    for (const mark of Object.values(chartMarksSwiss)) {
      expect(allowed).toContain(mark.fill);
      expect(allowed).toContain(mark.stroke);
      expect(mark.strokeWidth ?? 1).toBeLessThanOrEqual(1);
    }
  });
});
