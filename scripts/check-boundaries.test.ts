import { describe, expect, it } from "vitest";
import { findBoundaryViolations } from "./check-boundaries.ts";

const check = (source: string) => findBoundaryViolations([{ path: "a.ts", source }]);

describe("findBoundaryViolations", () => {
  it("flags importing react-native", () => {
    expect(check('import x from "react-native";')).toEqual([{ path: "a.ts", specifier: "react-native" }]);
  });

  it("flags re-exporting from react-dom subpaths", () => {
    expect(check('export * from "react-dom/client";')).toEqual([{ path: "a.ts", specifier: "react-dom/client" }]);
  });

  it("flags require() of react-aria-components", () => {
    expect(check('const c = require("react-aria-components");')).toEqual([
      { path: "a.ts", specifier: "react-aria-components" },
    ]);
  });

  it("flags @react-aria/* packages", () => {
    expect(check('import { useButton } from "@react-aria/button";')).toHaveLength(1);
  });

  it("allows react and workspace imports", () => {
    expect(check('import { useState } from "react";\nimport { color } from "@bauhaus/tokens";')).toEqual([]);
  });

  it("flags bare DOM globals", () => {
    expect(check("const t = document.title;")).toEqual([{ path: "a.ts", specifier: "document." }]);
    expect(check("window.addEventListener('x', f);")).toEqual([{ path: "a.ts", specifier: "window." }]);
  });

  it("ignores mentions in comments and member access like props.document", () => {
    expect(check("// uses document.title\n/* window.foo */\nconst a = props.document.x;")).toEqual([]);
  });
});
