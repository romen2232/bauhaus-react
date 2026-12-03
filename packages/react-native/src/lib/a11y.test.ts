import { HIDDEN } from "./a11y";

describe("HIDDEN", () => {
  it("hides the element and its descendants from screen readers", () => {
    expect(HIDDEN).toEqual({ accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" });
  });
});
