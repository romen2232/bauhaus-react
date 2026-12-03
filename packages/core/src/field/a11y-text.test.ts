import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { fieldHint } from "./a11y-text.ts";

describe("fieldHint", () => {
  it("puts the error first when invalid", () => {
    expect(fieldHint({ description: "Help", error: "Bad", isInvalid: true })).toBe("Bad. Help");
  });

  it("drops the error when not invalid", () => {
    expect(fieldHint({ description: "Help", error: "Bad", isInvalid: false })).toBe("Help");
  });

  it("skips non-string nodes", () => {
    expect(fieldHint({ description: createElement("span"), error: 3, isInvalid: true })).toBeUndefined();
    expect(fieldHint({ description: "Help", error: createElement("b"), isInvalid: true })).toBe("Help");
  });

  it("is undefined when there is nothing to say", () => {
    expect(fieldHint({ isInvalid: true })).toBeUndefined();
    expect(fieldHint({ description: "", error: "", isInvalid: true })).toBeUndefined();
  });
});
