import { describe, expect, it } from "vitest";
import { COMPONENTS, NOT_YET_PORTED, PORTED } from "./manifest.ts";

describe("manifest", () => {
  it("leaves unported everything but the ported list", () => {
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !PORTED.includes(n)));
  });

  it("has only Button ported for now", () => {
    expect([...PORTED].sort()).toEqual(["ButtonPlayful", "ButtonSoft", "ButtonSwiss"]);
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !["ButtonPlayful", "ButtonSoft", "ButtonSwiss"].includes(n)));
  });

  it("only lists ported names that exist", () => {
    for (const n of PORTED) expect(COMPONENTS).toContain(n);
  });
});
