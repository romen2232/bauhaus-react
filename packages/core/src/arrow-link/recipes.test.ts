import { describe, expect, it } from "vitest";
import { arrowLinkRecipe } from "./recipe.ts";

describe("arrowLinkRecipe", () => {
  it("returns a root and an arrow slot, grouped so the arrow can follow the link", () => {
    const r = arrowLinkRecipe({ size: "md", direction: "right" });
    expect(Object.keys(r).sort()).toEqual(["arrow", "root"]);
    expect(r.root.group).toBe(true);
    expect(r.root.hover).toMatchObject({ underline: { offset: 4 } });
  });

  it("maps each size to a text token", () => {
    const text = (size: "sm" | "md" | "lg" | "hero") => arrowLinkRecipe({ size, direction: "right" }).root.box.text;
    expect([text("sm"), text("md"), text("lg"), text("hero")]).toEqual(["sm", "lg", "3xl", "6xl"]);
  });

  it("hero steps up to 8xl when wide", () => {
    expect(arrowLinkRecipe({ size: "hero", direction: "right", wide: true }).root.box.text).toBe("8xl");
    expect(arrowLinkRecipe({ size: "lg", direction: "right", wide: true }).root.box.text).toBe("3xl");
  });

  it("only hero is tightly tracked", () => {
    expect(arrowLinkRecipe({ size: "hero", direction: "right" }).root.box.tracking).toBe("tight");
    expect(arrowLinkRecipe({ size: "md", direction: "right" }).root.box.tracking).toBeUndefined();
  });
});
