import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildThemeCss } from "./index.ts";

const declarations = (css: string) =>
  Object.fromEntries([...css.matchAll(/^\s*(--[\w-]+):\s*(.+?);(?:\s*\/\*.*\*\/)?\s*$/gm)].map((m) => [m[1], m[2]]));

const fixture = readFileSync(new URL("./__fixtures__/theme-0.7.css", import.meta.url), "utf8");

describe("buildThemeCss", () => {
  it("declares the 0.7 variables with the same values, minus the unused teal and khaki, plus the small Soft radius", () => {
    const { "--color-bh-teal": _teal, "--color-bh-khaki": _khaki, ...kept } = declarations(fixture);
    expect(Object.keys(kept).length).toBe(27);
    expect(declarations(buildThemeCss())).toEqual({ ...kept, "--radius-bh-soft-sm": "6px" });
  });

  it("keeps the accent as a reference to red", () => {
    expect(buildThemeCss()).toContain("--color-bh-accent: var(--color-bh-red);");
  });

  it("wraps tokens in @theme static and includes the keyframes", () => {
    const css = buildThemeCss();
    expect(css).toMatch(/^@theme static \{/m);
    for (const name of ["bh-spin", "bh-slide", "bh-grow", "bh-wordmark"]) expect(css).toContain(`@keyframes ${name}`);
  });
});
