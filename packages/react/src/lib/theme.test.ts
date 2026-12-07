import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cn } from "./cn";
import { SOFT_RADIUS_SM } from "./styles";

const css = readFileSync(resolve(import.meta.dirname, "../theme.css"), "utf8");

it("does not define the unused teal and khaki tokens", () => {
  expect(css).not.toMatch(/bh-teal|bh-khaki/);
});

it("defines the 6px small Soft radius next to the 20px one", () => {
  expect(css).toMatch(/--radius-bh-soft:\s*20px;/);
  expect(css).toMatch(/--radius-bh-soft-sm:\s*6px;/);
});

it("documents the small radius as for elements under 32px", () => {
  expect(css).toMatch(/under 32px/);
});

it.each([
  [["rounded-full", "rounded-bh-soft-sm"], "rounded-bh-soft-sm"],
  [["rounded-bh-soft", "rounded-bh-soft-sm"], "rounded-bh-soft-sm"],
  [["rounded-bh-soft-sm", "rounded-bh-soft"], "rounded-bh-soft"],
])("the small radius merges as a radius: %j", (input, expected) => {
  expect(cn(...input)).toBe(expected);
});

it("keeps the SOFT_RADIUS_SM constant in step with the token", () => {
  expect(`${SOFT_RADIUS_SM}px`).toBe(/--radius-bh-soft-sm:\s*(\d+px);/.exec(css)![1]);
});
