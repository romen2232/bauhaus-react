import { radioGroupPlayfulRecipe, radioGroupSoftRecipe, radioGroupSwissRecipe } from "@bauhaus/core";
import { describe, expect, it } from "vitest";
import { radioGroupClasses } from "./radio-classes.js";

const tokens = (s: string) => s.split(" ");

describe("radioGroupClasses", () => {
  it("makes the root and each radio a group and adds the browser cursor and focus ring", () => {
    const c = radioGroupClasses(radioGroupPlayfulRecipe({ color: "ink" }));
    expect(tokens(c.root)).toEqual(expect.arrayContaining(["group", "flex", "flex-col", "gap-2"]));
    expect(tokens(c.radio)).toEqual(expect.arrayContaining(["group", "data-[disabled]:opacity-50", "data-[disabled]:cursor-not-allowed"]));
    expect(c.circle).toContain("group-data-[focus-visible]:outline-bh-ink");
  });

  it("lays options out in a row only when the group is horizontal", () => {
    const { options } = radioGroupClasses(radioGroupSwissRecipe());
    expect(tokens(options)).toEqual(expect.arrayContaining(["flex-col", "group-data-[orientation=horizontal]:flex-row", "group-data-[orientation=horizontal]:flex-wrap", "group-data-[orientation=horizontal]:gap-x-6"]));
  });

  it("hides the dot until its circle is checked and paints it with the current text colour", () => {
    expect(tokens(radioGroupClasses(radioGroupSoftRecipe({ tone: "neutral" })).dot).sort()).toEqual(["bg-current", "data-[checked]:block", "hidden", "rounded-full", "size-2.5"]);
  });

  it("reads the checked fill from the recipe", () => {
    expect(tokens(radioGroupClasses(radioGroupPlayfulRecipe({ color: "blue" })).circle)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-blue", "data-[checked]:text-bh-paper", "rounded-full", "border-2"]));
    expect(tokens(radioGroupClasses(radioGroupSoftRecipe({ tone: "red" })).circle)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-red", "border-bh-charcoal", "bg-bh-sand"]));
    expect(tokens(radioGroupClasses(radioGroupSwissRecipe()).circle)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-ink", "data-[checked]:text-bh-paper-white"]));
  });

  it("draws no Swiss error marker (the accent rides on the option list) and keeps the option label in the look font", () => {
    const c = radioGroupClasses(radioGroupSwissRecipe());
    expect(c.errorMarker).toBe("");
    expect(c.optionLabel).toContain("font-bh-grotesk");
  });
});
