import { describe, expect, it } from "vitest";
import { findParityGaps } from "./check-parity.ts";

const base = {
  components: ["ButtonSwiss"],
  webOnly: {},
  notYetPorted: [],
  webExports: ["ButtonSwiss"],
  nativeExports: ["ButtonSwiss"],
};

describe("findParityGaps", () => {
  it("reports nothing when both platforms export the component", () => {
    expect(findParityGaps(base)).toEqual([]);
  });

  it("reports a component missing from native", () => {
    expect(findParityGaps({ ...base, nativeExports: [] })).toEqual(["ButtonSwiss: missing from bauhaus-react-native"]);
  });

  it("accepts a web-only component with a reason", () => {
    expect(findParityGaps({ ...base, nativeExports: [], webOnly: { ButtonSwiss: "DOM only" } })).toEqual([]);
  });

  it("accepts a not-yet-ported component", () => {
    expect(findParityGaps({ ...base, nativeExports: [], notYetPorted: ["ButtonSwiss"] })).toEqual([]);
  });

  it("asks to remove a ported component from NOT_YET_PORTED", () => {
    expect(findParityGaps({ ...base, notYetPorted: ["ButtonSwiss"] })).toEqual([
      "ButtonSwiss: listed as not yet ported but exported by both; remove it from NOT_YET_PORTED",
    ]);
  });

  it("reports a web export missing from COMPONENTS", () => {
    expect(findParityGaps({ ...base, components: [] })).toEqual([
      "ButtonSwiss: exported by bauhaus-react but missing from COMPONENTS",
    ]);
  });
});
