import { describe, expect, it } from "vitest";
import { PROJECT_CARD_DEFAULTS } from "./defaults.ts";
import { projectCardPlayfulRecipe } from "./recipe-playful.ts";
import { projectCardSoftRecipe } from "./recipe-soft.ts";
import { projectCardSwissRecipe } from "./recipe-swiss.ts";

const SLOTS = ["arrow", "description", "initial", "media", "root", "tag", "title"];

describe("project card recipes", () => {
  it("return the same slots in every look", () => {
    for (const r of [
      projectCardPlayfulRecipe(PROJECT_CARD_DEFAULTS.playful),
      projectCardSoftRecipe(PROJECT_CARD_DEFAULTS.soft),
      projectCardSwissRecipe(),
    ]) {
      expect(Object.keys(r).sort()).toEqual(SLOTS);
    }
  });

  it("makes Swiss a group whose initial and title follow the group's hover", () => {
    const r = projectCardSwissRecipe();
    expect(r.root.group).toBe(true);
    expect(r.initial.hoverFrom).toBe("group");
    expect(r.title.hoverFrom).toBe("group");
    expect(r.title.hover).toEqual({ underline: { thickness: 1, offset: 4 } });
    expect(r.initial.hover).toEqual({ fg: "ink" });
  });

  it("positions the Soft tag absolutely at top and left 4", () => {
    expect(projectCardSoftRecipe(PROJECT_CARD_DEFAULTS.soft).tag.box.position).toEqual({ absolute: { top: 4, left: 4 } });
  });

  it("fills the Playful card with its colour, contrast-safe text, and a large hover lift", () => {
    const { root } = projectCardPlayfulRecipe({ color: "blue" });
    expect(root.box).toMatchObject({ bg: "blue", fg: "paper" });
    expect(root.lift).toBe("large");
  });

  it("tones the Soft initial block and greys its media", () => {
    const r = projectCardSoftRecipe({ tone: "yellow" });
    expect(r.initial.box).toMatchObject({ bg: "yellow", fg: "ink" });
    expect(r.media.box.grayscale).toBe(true);
    expect(r.root.hover).toEqual({ darken: "sand" });
  });

  it("marks a Swiss card group only on the root", () => {
    const r = projectCardSwissRecipe();
    for (const [name, slot] of Object.entries(r)) expect(slot.group === true).toBe(name === "root");
  });
});
