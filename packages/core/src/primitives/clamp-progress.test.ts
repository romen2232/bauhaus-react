import { describe, expect, it } from "vitest";
import { clampProgress } from "./clamp-progress.ts";

describe("clampProgress", () => {
  it("treats NaN as 0", () => expect(clampProgress(Number.NaN)).toBe(0));
  it("clamps below 0", () => expect(clampProgress(-1)).toBe(0));
  it("clamps above 1", () => expect(clampProgress(2)).toBe(1));
  it("keeps in-range values", () => expect(clampProgress(0.4)).toBe(0.4));
});
