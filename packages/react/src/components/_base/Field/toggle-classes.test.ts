import { checkboxPlayfulRecipe, checkboxSoftRecipe, checkboxSwissRecipe, switchPlayfulRecipe, switchSoftRecipe, switchSwissRecipe } from "@bauhaus/core";
import { describe, expect, it } from "vitest";
import { checkboxClasses, switchClasses } from "./toggle-classes.js";

const tokens = (s: string) => s.split(" ");

describe("checkboxClasses", () => {
  it("adds the browser cursor and the focus ring on the label and the box, not the recipe", () => {
    const c = checkboxClasses(checkboxPlayfulRecipe({ tone: "ink" }));
    expect(tokens(c.button)).toEqual(expect.arrayContaining(["group", "flex", "data-[disabled]:opacity-50", "data-[disabled]:cursor-not-allowed"]));
    expect(c.box).toContain("group-data-[focus-visible]:outline-bh-ink");
  });

  it("reads the checked fill from the recipe", () => {
    expect(tokens(checkboxClasses(checkboxPlayfulRecipe({ tone: "blue" })).box)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-blue", "data-[checked]:text-bh-paper"]));
    expect(tokens(checkboxClasses(checkboxSoftRecipe({ tone: "neutral" })).box)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-charcoal", "rounded-bh-soft-sm"]));
    expect(tokens(checkboxClasses(checkboxSwissRecipe()).box)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-ink", "data-[checked]:text-bh-paper-white"]));
  });

  it("gives the root no group and Swiss no error marker (the accent rides on the box)", () => {
    expect(tokens(checkboxClasses(checkboxSwissRecipe()).root)).not.toContain("group");
    expect(checkboxClasses(checkboxSwissRecipe()).errorMarker).toBe("");
  });
});

describe("switchClasses", () => {
  it("moves the Playful thumb with a translate and eases it", () => {
    const c = switchClasses("playful", switchPlayfulRecipe({ tone: "ink" }));
    expect(c.thumb).toContain("data-[checked]:translate-x-6");
    expect(c.thumb).toContain("motion-safe:ease-out");
  });

  it("keeps the Soft and Swiss thumbs on margins, never a translate (frozen web classes)", () => {
    for (const c of [switchClasses("soft", switchSoftRecipe({ tone: "neutral" })), switchClasses("swiss", switchSwissRecipe())]) {
      expect(c.thumb).not.toContain("translate");
      expect(tokens(c.thumb)).toEqual(expect.arrayContaining(["data-[checked]:ml-auto", "data-[checked]:mr-1"]));
    }
  });

  it("reads the track fill and the focus ring", () => {
    const c = switchClasses("soft", switchSoftRecipe({ tone: "blue" }));
    expect(tokens(c.track)).toEqual(expect.arrayContaining(["data-[checked]:bg-bh-blue", "border-bh-charcoal"]));
    expect(c.track).toContain("group-data-[focus-visible]:outline-bh-ink");
  });
});
