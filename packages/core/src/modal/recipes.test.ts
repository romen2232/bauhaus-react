import { describe, expect, it } from "vitest";
import { MODAL_MAX_W, renderSlot, scrimCloses } from "./constants.ts";
import { modalPlayfulRecipe } from "./recipe-playful.ts";
import { modalSoftRecipe } from "./recipe-soft.ts";
import { modalSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", modalPlayfulRecipe],
  ["soft", modalSoftRecipe],
  ["swiss", modalSwissRecipe],
] as const;

describe("modal recipes", () => {
  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["scrim", "panel", "header", "title", "body", "footer"]) expect(slot in recipe()).toBe(true);
  });
  it("scrims are 60 / 60 / 40 percent", () => {
    expect(modalPlayfulRecipe().scrim.box).toEqual({ bg: "ink", alpha: 60 });
    expect(modalSoftRecipe().scrim.box).toEqual({ bg: "charcoal", alpha: 60 });
    expect(modalSwissRecipe().scrim.box).toEqual({ bg: "ink", alpha: 40 });
  });
  it("Playful panel sits on the large hard shadow", () => {
    expect(modalPlayfulRecipe().panel.shadow).toBe("hardLg");
  });
  it("Swiss panel has a top border only and no radius", () => {
    const { box } = modalSwissRecipe().panel;
    expect(box.borderSide).toBe("top");
    expect(box.radius).toBeUndefined();
  });
  it("Soft panel has the soft radius and no border", () => {
    const { box } = modalSoftRecipe().panel;
    expect(box.radius).toBe("soft");
    expect(box.border).toBeUndefined();
  });
});

describe("modal helpers", () => {
  it("scrimCloses never closes an alertdialog", () => {
    expect(scrimCloses("alertdialog", true)).toBe(false);
    expect(scrimCloses("dialog", true)).toBe(true);
    expect(scrimCloses("dialog", false)).toBe(false);
  });
  it("maps sizes to today's max widths", () => {
    expect(MODAL_MAX_W).toEqual({ sm: "sm", md: "lg", lg: "2xl" });
  });
  it("renderSlot calls a function slot with the api", () => {
    const close = () => {};
    expect(renderSlot((api) => (api.close === close ? "ok" : "no"), { close })).toBe("ok");
    expect(renderSlot("plain", { close })).toBe("plain");
  });
});
