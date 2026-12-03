import { describe, expect, it } from "vitest";
import { ICON_BUTTON_DEFAULTS } from "./defaults.ts";
import { iconButtonPlayfulRecipe } from "./recipe-playful.ts";
import { iconButtonSoftRecipe } from "./recipe-soft.ts";
import { iconButtonSwissRecipe } from "./recipe-swiss.ts";

const playful = (o = {}) => iconButtonPlayfulRecipe({ ...ICON_BUTTON_DEFAULTS.playful, disabled: false, ...o }).root;
const soft = (o = {}) => iconButtonSoftRecipe({ ...ICON_BUTTON_DEFAULTS.soft, disabled: false, ...o }).root;
const swiss = (o = {}) => iconButtonSwissRecipe({ ...ICON_BUTTON_DEFAULTS.swiss, disabled: false, ...o }).root;

describe("ICON_BUTTON_DEFAULTS", () => {
  it("matches the 0.7 web defaults", () => {
    expect(ICON_BUTTON_DEFAULTS).toEqual({
      playful: { variant: "solid", size: "md" },
      soft: { variant: "solid", size: "md" },
      swiss: { variant: "outline", size: "md" },
    });
  });
});

describe("icon button recipes", () => {
  it("are round in every look (Swiss circle is the pill exception)", () => {
    expect(playful().box.radius).toBe("full");
    expect(soft().box.radius).toBe("full");
    expect(swiss({ variant: "solid" }).box.radius).toBe("full");
    expect(swiss({ variant: "outline" }).box.radius).toBe("full");
  });

  it("sizes the square 8, 11 and 14", () => {
    expect([playful({ size: "sm" }), playful(), playful({ size: "lg" })].map((r) => r.box.size)).toEqual([8, 11, 14]);
    expect(playful({ size: "lg" }).box.text).toBe("xl");
  });

  it("Playful lifts when enabled and dims when disabled", () => {
    expect(playful().lift).toBeTruthy();
    expect(playful({ disabled: true }).lift).toBeFalsy();
    expect(playful({ disabled: true }).dim).toBe(true);
  });

  it("Soft outline is a sand fill that darkens sand, with no border", () => {
    const r = soft({ variant: "outline" });
    expect(r.box).toMatchObject({ bg: "sand", fg: "ink" });
    expect(r.box.border).toBeUndefined();
    expect(r.hover).toEqual({ darken: "sand" });
    expect(soft({ disabled: true }).hover).toEqual({ darken: "neutral" });
  });

  it("Swiss drops hover when disabled and keeps the colour motion", () => {
    expect(swiss({ disabled: true }).hover).toBeUndefined();
    expect(swiss({ disabled: true }).motion).toBe("colors");
    expect(swiss({ variant: "outline" }).hover).toEqual({ bg: "ink", fg: "paperWhite" });
  });
});
