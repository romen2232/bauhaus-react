import { color } from "@bauhaus/tokens";
import type { ColorToken } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { cardSoftRecipe } from "../card/recipe-soft.ts";
import { footerSoftRecipe } from "../footer/recipe-soft.ts";
import { textLinkPlayfulRecipe } from "./recipe-playful.ts";
import { textLinkSoftRecipe } from "./recipe-soft.ts";
import { textLinkSwissRecipe } from "./recipe-swiss.ts";
import { ARROW_GLYPH } from "./arrow.ts";
import { TEXT_LINK_DEFAULTS } from "./defaults.ts";

const hex = (t: ColorToken | "transparent" | undefined): string => {
  if (t === undefined || t === "transparent" || t === "accent") throw new Error(`no solid colour: ${String(t)}`);
  return color[t];
};
const luminance = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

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

  it("Soft is underlined at rest with a faint rule of its text colour that firms up on hover", () => {
    const { root } = textLinkSoftRecipe();
    expect(root.box.underline).toEqual({ thickness: 1, offset: 4, color: "current", alpha: 40 });
    expect(root.box.noUnderline).toBeUndefined();
    expect(root.hover).toEqual({ decoration: { thickness: 2, color: "current" } });
  });

  // A Soft link sets no colour, so it takes the text colour of whatever it sits on.
  const card = cardSoftRecipe({ linked: false });
  const footer = footerSoftRecipe();
  const grounds = [
    ["paper", "paper", "ink"],
    ["sand", "sand", "ink"],
    ["the CardSoft header", card.header.box.bg, card.header.box.fg],
    ["the CardSoft footer", card.root.box.bg, card.footer.box.fg],
    ["a FooterSoft column", footer.root.box.bg, footer.root.box.fg],
    ["the FooterSoft bottom row", footer.root.box.bg, footer.bottom.box.fg],
  ] as const;

  it.each(grounds)("Soft link text and hover rule are readable on %s", (_name, bg, fg) => {
    const { root } = textLinkSoftRecipe();
    const text = hex(root.box.fg ?? fg);
    const hover = root.hover && !("darken" in root.hover) ? root.hover.decoration?.color : undefined;
    expect(contrast(text, hex(bg))).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hover === "current" ? text : hex(hover), hex(bg))).toBeGreaterThanOrEqual(3);
  });

  it("exposes the arrow glyphs and the Soft default arrow", () => {
    expect(ARROW_GLYPH).toEqual({ right: "→", "up-right": "↗", down: "↓" });
    expect(TEXT_LINK_DEFAULTS.soft.arrow).toBe("right");
  });
});
