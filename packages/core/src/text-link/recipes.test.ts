import { describe, expect, it } from "vitest";
import { textLinkPlayfulRecipe } from "./recipe-playful.ts";
import { textLinkSoftRecipe } from "./recipe-soft.ts";
import { textLinkSwissRecipe } from "./recipe-swiss.ts";
import { ARROW_GLYPH } from "./arrow.ts";
import { TEXT_LINK_DEFAULTS } from "./defaults.ts";

describe("text link recipes", () => {
  it("return a root and an arrow slot in every look", () => {
    for (const r of [textLinkPlayfulRecipe(), textLinkSoftRecipe(), textLinkSwissRecipe()]) {
      expect(Object.keys(r).sort()).toEqual(["arrow", "root"]);
    }
  });

  it("Swiss is underlined at rest with a thin rule that thickens on hover", () => {
    const { root } = textLinkSwissRecipe();
    expect(root.box.underline).toEqual({ thickness: 1, offset: 4 });
    expect(root.hover).toEqual({ decoration: { thickness: 2 } });
  });

  it("Playful underlines the root but not the arrow", () => {
    const { root, arrow } = textLinkPlayfulRecipe();
    expect(root.box.underline).toEqual({ thickness: 2, offset: 4 });
    expect(arrow.box.underline).toBeUndefined();
    expect(arrow.box.noUnderline).toBe(true);
  });

  it("Soft is underlined at rest with a faint charcoal rule that firms up to ink on hover", () => {
    const { root } = textLinkSoftRecipe();
    expect(root.box.underline).toEqual({ thickness: 1, offset: 4, color: "charcoal", alpha: 40 });
    expect(root.box.noUnderline).toBeUndefined();
    expect(root.hover).toEqual({ decoration: { thickness: 2, color: "ink" } });
  });

  it("exposes the arrow glyphs and the Soft default arrow", () => {
    expect(ARROW_GLYPH).toEqual({ right: "→", "up-right": "↗", down: "↓" });
    expect(TEXT_LINK_DEFAULTS.soft.arrow).toBe("right");
  });
});
