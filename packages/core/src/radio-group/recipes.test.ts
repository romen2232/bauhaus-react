import { describe, expect, it } from "vitest";
import { RADIO_GROUP_DEFAULTS } from "./defaults.ts";
import { radioGroupPlayfulRecipe } from "./recipe-playful.ts";
import { radioGroupSoftRecipe } from "./recipe-soft.ts";
import { radioGroupSwissRecipe } from "./recipe-swiss.ts";

const looks = [
  ["playful", () => radioGroupPlayfulRecipe(RADIO_GROUP_DEFAULTS.playful)],
  ["soft", () => radioGroupSoftRecipe(RADIO_GROUP_DEFAULTS.soft)],
  ["swiss", () => radioGroupSwissRecipe()],
] as const;

describe("radio group recipes", () => {
  it("defaults to an ink fill in Playful and a neutral tone in Soft", () => {
    expect(RADIO_GROUP_DEFAULTS).toEqual({ playful: { tone: "ink" }, soft: { tone: "neutral" } });
  });

  it.each(looks)("%s defines every slot", (_look, recipe) => {
    for (const slot of ["root", "label", "required", "description", "error", "errorMarker", "options", "radio", "circle", "dot", "optionLabel"]) {
      expect(slot in recipe()).toBe(true);
    }
  });

  it.each(looks)("%s lays options out in a column and in a wrapping row when horizontal", (_look, recipe) => {
    const { options } = recipe();
    expect(options.box.layout).toBe("column");
    expect(options.on?.horizontal?.layout).toBe("row");
    expect(options.on?.horizontal?.wrap).toBe(true);
    expect(options.on?.horizontal?.gapX).toBe(6);
    expect(options.onFrom).toBe("group");
  });

  it.each(looks)("%s keeps the root as the group and each radio as its own group that dims when disabled", (_look, recipe) => {
    expect(recipe().root.group).toBe(true);
    expect(recipe().radio.group).toBe(true);
    expect(recipe().radio.on?.disabled?.opacity).toBe(50);
  });

  it.each(looks)("%s never reads group-level invalid or disabled on a radio part (it would leak from the group root)", (_look, recipe) => {
    const r = recipe();
    for (const slot of [r.radio, r.circle, r.dot, r.optionLabel]) {
      expect(slot.onFrom === "group").toBe(false);
    }
  });

  it.each(looks)("%s draws a round circle and a round dot with no lift", (_look, recipe) => {
    expect(recipe().circle.box.radius).toBe("full");
    expect(recipe().dot.box.radius).toBe("full");
    expect(recipe().dot.lift).toBeUndefined();
  });

  it.each(looks)("%s never styles an error message in red text", (look, recipe) => {
    // Soft sets no colour: the message takes the ground's.
    expect(recipe().error.box.fg).toBe(look === "soft" ? undefined : "ink");
  });

  it("gives Playful and Soft a red error marker and Swiss none (one accent rule rides on the option list)", () => {
    expect(radioGroupPlayfulRecipe(RADIO_GROUP_DEFAULTS.playful).errorMarker.box.bg).toBe("red");
    expect(radioGroupSoftRecipe(RADIO_GROUP_DEFAULTS.soft).errorMarker.box.radius).toBe("full");
    expect(radioGroupSwissRecipe().errorMarker.box.bg).toBeUndefined();
    expect(radioGroupSwissRecipe().options.on?.invalid?.ruleLeft).toBe("accent");
    expect(radioGroupSwissRecipe().circle.on?.invalid).toBeUndefined();
    expect(radioGroupPlayfulRecipe(RADIO_GROUP_DEFAULTS.playful).circle.on?.invalid?.border).toEqual({ width: 2, color: "red" });
    expect(radioGroupSoftRecipe(RADIO_GROUP_DEFAULTS.soft).circle.on?.invalid?.ring).toEqual({ width: 2, color: "red" });
  });

  it("Playful circle is a 2px ink ring on white that fills with the colour with matching text", () => {
    const r = radioGroupPlayfulRecipe({ tone: "red" });
    expect(r.circle.box.border).toEqual({ width: 2, color: "ink" });
    expect(r.circle.box.bg).toBe("paperWhite");
    expect(r.circle.on?.checked?.bg).toBe("red");
    expect(r.circle.on?.checked?.fg).toBe("ink");
  });

  it("Soft unchecked circle has a 1px charcoal outline on sand", () => {
    const r = radioGroupSoftRecipe(RADIO_GROUP_DEFAULTS.soft);
    expect(r.circle.box.border).toEqual({ width: 1, color: "charcoal" });
    expect(r.circle.box.bg).toBe("sand");
    expect(r.circle.on?.checked?.bg).toBe("charcoal");
    expect(r.circle.on?.checked?.fg).toBe("paper");
  });

  it("Soft tone fills the checked circle", () => {
    expect(radioGroupSoftRecipe({ tone: "blue" }).circle.on?.checked?.bg).toBe("blue");
  });

  it("Swiss circle is a round hairline ring that turns solid ink", () => {
    const r = radioGroupSwissRecipe();
    expect(r.circle.box.border).toEqual({ width: 1, color: "ink" });
    expect(r.circle.box.bg).toBe("transparent");
    expect(r.circle.on?.checked).toEqual({ bg: "ink", fg: "paperWhite" });
    expect(r.optionLabel.box.font).toBe("grotesk");
  });
});
