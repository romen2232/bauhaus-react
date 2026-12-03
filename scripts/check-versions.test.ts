import { describe, expect, it } from "vitest";
import { findVersionDrift } from "./check-versions.ts";

// `null` means "no VERSION const"; an `undefined` argument would fall back to the default and hide the case.
const pkg = (name: string) => (v: string, c: string | null = v) => ({ name, version: v, versionConst: c ?? undefined });
const web = pkg("bauhaus-react");
const native = pkg("bauhaus-react-native");

describe("findVersionDrift", () => {
  it("passes when both packages and both VERSION consts agree", () => {
    expect(findVersionDrift([web("0.8.0"), native("0.8.0")])).toEqual([]);
  });
  it("reports packages out of lockstep", () => {
    expect(findVersionDrift([web("0.7.0"), native("0.8.0")])).toEqual([
      "bauhaus-react-native: version 0.8.0 differs from bauhaus-react 0.7.0; public packages version in lockstep",
    ]);
  });
  it("reports a stale VERSION const", () => {
    expect(findVersionDrift([web("0.8.0", "0.7.0"), native("0.8.0")])).toEqual([
      'bauhaus-react: src/index.ts exports VERSION "0.7.0" but package.json says 0.8.0',
    ]);
  });
  it("reports a missing VERSION const", () => {
    expect(findVersionDrift([web("0.8.0"), native("0.8.0", null)])).toEqual([
      "bauhaus-react-native: src/index.ts has no `export const VERSION`",
    ]);
  });
});
