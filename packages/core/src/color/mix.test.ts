import { describe, expect, it } from "vitest";
import { DARKEN, mixHex } from "./mix.ts";

describe("mixHex", () => {
  it("mixes red with paper at 90%", () => {
    expect(mixHex("#ea4535", "#f4efe6", 0.9)).toBe("#eb5647");
  });

  it("mixes blue with ink at 90%", () => {
    expect(mixHex("#1f5fd8", "#111111", 0.9)).toBe("#1e57c4");
  });

  it("returns lowercase #rrggbb and the endpoints at weight 1 and 0", () => {
    expect(mixHex("#EA4535", "#000000", 1)).toBe("#ea4535");
    expect(mixHex("#EA4535", "#000000", 0)).toBe("#000000");
  });
});

describe("DARKEN", () => {
  it("steps red towards paper and every other tone towards ink", () => {
    expect(DARKEN.red).toEqual({ base: "#ea4535", mixWith: "#f4efe6" });
    expect(DARKEN.blue).toEqual({ base: "#1f5fd8", mixWith: "#111111" });
    expect(DARKEN.neutral.base).toBe("#464646");
    expect(DARKEN.sand.mixWith).toBe("#111111");
  });
});
