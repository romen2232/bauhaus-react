import { describe, expect, it } from "vitest";
import { cardPlayfulRecipe } from "./recipe-playful.ts";
import { cardSoftRecipe } from "./recipe-soft.ts";
import { cardSwissRecipe } from "./recipe-swiss.ts";

describe("card recipes", () => {
  it("return root, header, body and footer in every look", () => {
    for (const r of [cardPlayfulRecipe({ linked: false }), cardSoftRecipe({ linked: false }), cardSwissRecipe({ linked: false })]) {
      expect(Object.keys(r)).toEqual(expect.arrayContaining(["body", "footer", "header", "root"]));
    }
  });

  it("gives Playful a static hard shadow and lifts only when linked", () => {
    expect(cardPlayfulRecipe({ linked: false }).root).toMatchObject({ shadow: "hard", focusRing: false });
    expect(cardPlayfulRecipe({ linked: false }).root.lift).toBeFalsy();
    expect(cardPlayfulRecipe({ linked: true }).root).toMatchObject({ shadow: "hard", lift: true, focusRing: true });
  });

  it("lightens Soft to white with an ink outline when linked, and never otherwise", () => {
    expect(cardSoftRecipe({ linked: true }).root.hover).toEqual({ bg: "paperWhite", border: "ink" });
    expect(cardSoftRecipe({ linked: true }).root).toMatchObject({ motion: "colors", focusRing: true });
    expect(cardSoftRecipe({ linked: false }).root.hover).toBeUndefined();
  });

  it("changes only the Swiss border colour when linked", () => {
    expect(cardSwissRecipe({ linked: true }).root.hover).toEqual({ border: "ink" });
    expect(cardSwissRecipe({ linked: false }).root.hover).toBeUndefined();
  });

  it("separates Playful and Swiss header and footer with a rule", () => {
    expect(cardPlayfulRecipe({ linked: false }).header.box).toMatchObject({ borderSide: "bottom", border: { width: 2, color: "ink" } });
    expect(cardPlayfulRecipe({ linked: false }).footer.box).toMatchObject({ borderSide: "top", border: { width: 2, color: "ink" } });
    expect(cardSwissRecipe({ linked: false }).header.box).toMatchObject({ borderSide: "bottom", border: { width: 1, color: "rule" } });
    expect(cardSwissRecipe({ linked: false }).footer.box).toMatchObject({ borderSide: "top", border: { width: 1, color: "rule" } });
  });
});
