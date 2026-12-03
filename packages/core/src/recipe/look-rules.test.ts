import { describe, expect, it } from "vitest";
import { BUTTON_DEFAULTS } from "../button/defaults.ts";
import { buttonPlayfulRecipe } from "../button/recipe-playful.ts";
import { buttonSoftRecipe } from "../button/recipe-soft.ts";
import { buttonSwissRecipe } from "../button/recipe-swiss.ts";
import type { Recipe } from "./types.ts";

type Entry = { look: "playful" | "soft" | "swiss"; name: string; recipe: Recipe<string> };

/** Every family task appends its recipes here. */
const RECIPES: Entry[] = [
  ...(["solid", "outline", "color"] as const).flatMap((variant): Entry[] =>
    [false, true].flatMap((disabled) => [
      { look: "playful", name: `ButtonPlayful ${variant} disabled=${disabled}`, recipe: buttonPlayfulRecipe({ ...BUTTON_DEFAULTS.playful, variant, disabled }) },
      { look: "soft", name: `ButtonSoft ${variant} disabled=${disabled}`, recipe: buttonSoftRecipe({ ...BUTTON_DEFAULTS.soft, variant, disabled }) },
      { look: "swiss", name: `ButtonSwiss ${variant} disabled=${disabled}`, recipe: buttonSwissRecipe({ ...BUTTON_DEFAULTS.swiss, variant, disabled }) },
    ]),
  ),
];

const slotsOf = (look: Entry["look"]) =>
  RECIPES.filter((e) => e.look === look).flatMap((e) => Object.entries(e.recipe).map(([slot, r]) => ({ id: `${e.name} / ${slot}`, r })));

describe("look rules", () => {
  it("has recipes for every look", () => {
    for (const look of ["playful", "soft", "swiss"] as const) expect(slotsOf(look).length).toBeGreaterThan(0);
  });

  describe("Soft", () => {
    it.each(slotsOf("soft"))("$id has no border, lift or shadow", ({ r }) => {
      expect(r.box.border).toBeUndefined();
      expect(r.lift).toBeFalsy();
      expect(r.shadow).toBeUndefined();
    });
  });

  describe("Swiss", () => {
    it.each(slotsOf("swiss"))("$id has no lift or shadow and only square or full radius", ({ r }) => {
      expect(r.lift).toBeFalsy();
      expect(r.shadow).toBeUndefined();
      if (r.box.radius !== undefined) expect(["none", "full"]).toContain(r.box.radius);
    });
  });

  describe("Playful", () => {
    it.each(slotsOf("playful"))("$id never uses the soft radius", ({ r }) => {
      expect(r.box.radius).not.toBe("soft");
    });
  });
});
