import { describe, expect, it } from "vitest";
import { audioPlayerPlayfulRecipe } from "./recipe-playful.ts";
import { audioPlayerSoftRecipe } from "./recipe-soft.ts";
import { audioPlayerSwissRecipe } from "./recipe-swiss.ts";

const SLOTS = ["root", "play", "scrubber", "track", "trackLine", "thumb", "time"];

describe("audio player recipes", () => {
  it.each([
    ["playful", audioPlayerPlayfulRecipe],
    ["soft", audioPlayerSoftRecipe],
    ["swiss", audioPlayerSwissRecipe],
  ] as const)("%s defines every slot", (_look, recipe) => {
    const r = recipe();
    for (const slot of SLOTS) expect(slot in r, slot).toBe(true);
  });

  it("Soft also defines the big and small time slots", () => {
    const r = audioPlayerSoftRecipe();
    expect(r.bigTime.box).toMatchObject({ text: "6xl", weight: "light", leading: "none", tabular: true });
    expect(r.smallTime.box).toMatchObject({ text: "sm", tabular: true, fg: "muted" });
  });

  it("Playful has an ink round play button and a yellow square thumb", () => {
    const r = audioPlayerPlayfulRecipe();
    expect(r.play.box).toMatchObject({ bg: "ink", fg: "paper", radius: "full" });
    expect(r.thumb.box).toMatchObject({ bg: "yellow", radius: "none", border: { width: 2, color: "ink" } });
  });

  it("Swiss has a square outlined play button, a hairline track and a square ink thumb", () => {
    const r = audioPlayerSwissRecipe();
    expect(r.play.box).toMatchObject({ border: { width: 1, color: "ink" } });
    expect(r.play.box.radius).toBeUndefined();
    expect(r.trackLine.box).toMatchObject({ bg: "ink", h: 0.25 });
    expect(r.thumb.box).toMatchObject({ bg: "ink" });
    expect(r.thumb.box.radius).toBeUndefined();
  });
});
