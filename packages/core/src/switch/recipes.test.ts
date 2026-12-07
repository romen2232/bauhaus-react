import { SOFT_TONE_TEXT_ON, TEXT_ON } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { SWITCH_DEFAULTS } from "./defaults.ts";
import { switchPlayfulRecipe } from "./recipe-playful.ts";
import { switchSoftRecipe } from "./recipe-soft.ts";
import { switchSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", () => switchPlayfulRecipe(SWITCH_DEFAULTS.playful)],
  ["soft", () => switchSoftRecipe(SWITCH_DEFAULTS.soft)],
  ["swiss", () => switchSwissRecipe()],
] as const;

describe("switch recipes", () => {
  it("defaults to an ink fill in Playful and a neutral tone in Soft", () => {
    expect(SWITCH_DEFAULTS).toEqual({ playful: { tone: "ink" }, soft: { tone: "neutral" } });
  });

  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "button", "track", "thumb"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s never styles an error message in red text and dims when disabled", (look, recipe) => {
    // Soft sets no colour: the message takes the ground's.
    expect(recipe().error.box.fg).toBe(look === "soft" ? undefined : "ink");
    expect(recipe().button.group).toBe(true);
    expect(recipe().button.on?.disabled?.opacity).toBe(50);
  });

  it.each(looks)("%s moves the thumb sideways when checked", (_look, recipe) => {
    expect(recipe().thumb.on?.checked?.translateX).toBeGreaterThan(0);
  });

  it("Soft unchecked track and thumb have a 1px charcoal outline", () => {
    const r = switchSoftRecipe(SWITCH_DEFAULTS.soft);
    expect(r.track.box.border).toEqual({ width: 1, color: "charcoal" });
    expect(r.track.box.bg).toBe("sand");
    expect(r.thumb.box.border).toEqual({ width: 1, color: "charcoal" });
    expect(r.thumb.box.bg).toBe("charcoal");
  });

  it("Swiss thumb uses no lift, radius or border", () => {
    const { thumb } = switchSwissRecipe();
    expect(thumb.lift).toBeFalsy();
    expect(thumb.box.radius).toBeUndefined();
    expect(thumb.box.border).toBeUndefined();
    expect(switchSwissRecipe().track.box.radius).toBe("none");
  });

  it("Playful on-fill uses the colour and its readable text colour on the track", () => {
    expect(switchPlayfulRecipe({ tone: "yellow" }).track.on?.checked).toEqual({ bg: "yellow", fg: TEXT_ON.yellow });
    expect(switchPlayfulRecipe({ tone: "ink" }).thumb.on?.checked?.bg).toBe("paperWhite");
  });

  it("Soft on-fill uses the tone on the track", () => {
    expect(switchSoftRecipe({ tone: "blue" }).track.on?.checked).toEqual({ bg: "blue", fg: SOFT_TONE_TEXT_ON.blue });
    expect(switchSoftRecipe({ tone: "neutral" }).track.on?.checked?.bg).toBe("charcoal");
  });

  it("gives Playful and Soft a red error marker and Swiss none (its accent rides on the invalid track)", () => {
    expect(switchSwissRecipe().errorMarker.box.bg).toBeUndefined();
    expect(switchSwissRecipe().track.on?.invalid?.border).toEqual({ width: 1, color: "accent" });
    expect(switchSwissRecipe().track.box).toMatchObject({ h: 7, w: 12 });
    expect(switchSwissRecipe().thumb.box.size).toBe(5);
    expect(switchPlayfulRecipe(SWITCH_DEFAULTS.playful).errorMarker.box.bg).toBe("red");
    expect(switchSoftRecipe(SWITCH_DEFAULTS.soft).errorMarker.box.bg).toBe("red");
  });
});
