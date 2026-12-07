import { surfaceRadius } from "./surfaceRadius";

test("soft surfaces take the soft radius and clip their content", () => {
  expect(surfaceRadius("soft")).toContain("rounded-bh-soft");
  expect(surfaceRadius("soft")).toContain("overflow-hidden");
});

test.each(["mix", "playful", "swiss"] as const)("%s stays sharp", (look) => {
  expect(surfaceRadius(look)).toBe("");
});
