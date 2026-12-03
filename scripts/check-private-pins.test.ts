import { describe, expect, it } from "vitest";
import { findUnpinnedPrivateImports } from "./check-private-pins.ts";

const pkg = (deps: Record<string, string>, source: string) => ({ name: "pkg", dependencies: deps, files: [{ path: "src/a.ts", source }] });

describe("findUnpinnedPrivateImports", () => {
  it("flags a /private/ import whose dependency uses a range", () => {
    const r = findUnpinnedPrivateImports([pkg({ "react-stately": "^3.52.0" }, 'import { x } from "react-stately/private/form/y";')]);
    expect(r).toEqual(["pkg: react-stately is imported from a /private/ path (src/a.ts) but declared as ^3.52.0; pin an exact version"]);
  });

  it("flags type imports, re-exports and scoped packages", () => {
    const deps = { "@scope/lib": "~1.0.0" };
    expect(findUnpinnedPrivateImports([pkg(deps, 'import type { T } from "@scope/lib/private/t";')])).toHaveLength(1);
    expect(findUnpinnedPrivateImports([pkg(deps, 'export * from "@scope/lib/private/t";')])).toHaveLength(1);
  });

  it("accepts an exact version and ignores public subpaths", () => {
    expect(findUnpinnedPrivateImports([pkg({ "react-stately": "3.52.0" }, 'import { x } from "react-stately/private/form/y";')])).toEqual([]);
    expect(findUnpinnedPrivateImports([pkg({ "react-stately": "^3.52.0" }, 'import { x } from "react-stately";')])).toEqual([]);
  });

  it("flags a private import of a dependency that is not declared at all", () => {
    expect(findUnpinnedPrivateImports([pkg({}, 'import { x } from "react-stately/private/form/y";')])).toHaveLength(1);
  });
});
