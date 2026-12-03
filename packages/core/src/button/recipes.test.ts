import { describe, expect, it } from "vitest";
import { BUTTON_DEFAULTS } from "./defaults.ts";
import { buttonPlayfulRecipe } from "./recipe-playful.ts";
import { buttonSoftRecipe } from "./recipe-soft.ts";
import { buttonSwissRecipe } from "./recipe-swiss.ts";

const playful = (o: Partial<Parameters<typeof buttonPlayfulRecipe>[0]> = {}) =>
  buttonPlayfulRecipe({ ...BUTTON_DEFAULTS.playful, disabled: false, ...o }).root;
const soft = (o: Partial<Parameters<typeof buttonSoftRecipe>[0]> = {}) =>
  buttonSoftRecipe({ ...BUTTON_DEFAULTS.soft, disabled: false, ...o }).root;
const swiss = (o: Partial<Parameters<typeof buttonSwissRecipe>[0]> = {}) =>
  buttonSwissRecipe({ ...BUTTON_DEFAULTS.swiss, disabled: false, ...o }).root;

describe("BUTTON_DEFAULTS", () => {
  it("matches the 0.7 web defaults", () => {
    expect(BUTTON_DEFAULTS).toEqual({
      playful: { variant: "solid", color: "yellow", size: "md" },
      soft: { variant: "solid", tone: "blue", size: "md" },
      swiss: { variant: "solid", size: "md" },
    });
  });
});

describe("buttonPlayfulRecipe", () => {
  it("lifts when enabled and dims instead when disabled", () => {
    expect(playful().lift).toBe(true);
    expect(playful().dim).toBeFalsy();
    expect(playful({ disabled: true }).lift).toBe(false);
    expect(playful({ disabled: true }).dim).toBe(true);
  });

  it("fills the color variant with the chosen color and a contrasting text", () => {
    const box = playful({ variant: "color", color: "blue" }).box;
    expect(box).toMatchObject({ bg: "blue", fg: "paper", border: { width: 2, color: "ink" } });
  });

  it("sizes the pill", () => {
    expect(playful({ size: "lg" }).box).toMatchObject({ h: 14, px: 8, text: "base", radius: "full" });
  });
});

describe("buttonSoftRecipe", () => {
  it("darkens the tone on hover and keeps it when disabled (0.7 web output)", () => {
    expect(soft({ variant: "color", tone: "red" }).hover).toEqual({ darken: "red" });
    expect(soft({ variant: "color", tone: "red", disabled: true }).hover).toEqual({ darken: "red" });
    expect(soft({ disabled: true }).dim).toBe(true);
  });

  it("uses a sand fill for outline and has no border", () => {
    const r = soft({ variant: "outline" });
    expect(r.box).toMatchObject({ bg: "sand", fg: "ink" });
    expect(r.box.border).toBeUndefined();
    expect(r.hover).toEqual({ darken: "sand" });
  });
});

describe("buttonSwissRecipe", () => {
  it("drops hover when disabled but keeps the colour motion", () => {
    const r = swiss({ disabled: true });
    expect(r.hover).toBeUndefined();
    expect(r.motion).toBe("colors");
    expect(r.dim).toBe(true);
  });

  it("is a pill only at size sm", () => {
    expect(swiss({ size: "sm" }).box.radius).toBe("full");
    expect(swiss({ size: "md" }).box.radius).toBeUndefined();
  });

  it("uses the accent for the color variant and inverts on hover", () => {
    const r = swiss({ variant: "color" });
    expect(r.box).toMatchObject({ bg: "accent", fg: "ink" });
    expect(r.hover).toEqual({ bg: "ink", fg: "paperWhite" });
  });
});
