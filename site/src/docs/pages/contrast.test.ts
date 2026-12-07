import { contrastRatio, grade } from "./contrast";

test("computes WCAG contrast ratios", () => {
  expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 5);
  expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 5);
  expect(contrastRatio("#777777", "#777777")).toBe(1);
});

test("grades a ratio for text, without rounding a near miss up", () => {
  expect(grade(4.5)).toBe("AA");
  expect(grade(4.499)).toBe("Large only");
  expect(grade(3)).toBe("Large only");
  expect(grade(2.999)).toBe("Fail");
});
