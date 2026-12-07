import { describe, expect, it } from "vitest";
import { syncVersionConst } from "./sync-version-const.ts";

describe("syncVersionConst", () => {
  it("replaces the VERSION literal", () =>
    expect(syncVersionConst('export const VERSION = "0.8.0";\nexport * from "./x";', "1.0.0")).toBe('export const VERSION = "1.0.0";\nexport * from "./x";'));
  it("throws when there is no VERSION const", () =>
    expect(() => syncVersionConst("export {}", "1.0.0")).toThrow("no `export const VERSION`"));
});
