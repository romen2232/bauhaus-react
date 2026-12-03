import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildThemeCss } from "./index.ts";

const declarations = (css: string) =>
  Object.fromEntries([...css.matchAll(/^\s*(--[\w-]+):\s*(.+?);(?:\s*\/\*.*\*\/)?\s*$/gm)].map((m) => [m[1], m[2]]));

const fixture = readFileSync(new URL("./__fixtures__/theme-0.7.css", import.meta.url), "utf8");

describe("buildThemeCss", () => {
  it("declares the same variables with the same values as 0.7", () => {
    const expected = declarations(fixture);
    expect(Object.keys(expected).length).toBe(29);
    expect(declarations(buildThemeCss())).toEqual(expected);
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
