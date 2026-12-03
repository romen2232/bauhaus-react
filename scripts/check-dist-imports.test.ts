import { describe, expect, it } from "vitest";
import { findPrivateImports } from "./check-dist-imports.ts";

const check = (source: string) => findPrivateImports([{ path: "dist/index.js", source }]);

describe("findPrivateImports", () => {
  it("flags a static import of a private package", () => {
    expect(check('import { color } from "@bauhaus/tokens";')).toEqual(["dist/index.js: @bauhaus/tokens"]);
  });

  it("flags a re-export, a side-effect import, a dynamic import and a type import", () => {
    expect(check('export * from "@bauhaus/core";')).toHaveLength(1);
    expect(check('import "@bauhaus/core";')).toHaveLength(1);
    expect(check('const m = await import("@bauhaus/core");')).toHaveLength(1);
    expect(check('import type { SlotRecipe } from "@bauhaus/core";')).toHaveLength(1);
  });

  it("allows public and relative specifiers", () => {
    expect(check('import { useState } from "react";\nimport { x } from "./tokens/src/index.js";')).toEqual([]);
  });
});
