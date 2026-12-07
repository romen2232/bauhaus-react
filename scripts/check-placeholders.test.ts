import { describe, expect, it } from "vitest";
import { findPlaceholders } from "./check-placeholders.ts";

const scan = (source: string) => findPlaceholders([{ path: "site/src/demo.tsx", source }]);

describe("findPlaceholders", () => {
  it("passes content about the library", () => {
    expect(scan('<TopBar brand="bauhaus-react" />\n<Stamp text="Est. 1919 · Weimar · " />')).toEqual([]);
  });
  it.each(["Studio Modulo", "OffMenu", "Mijonju", "Est. 2019", "est.2019", 'href="/work/modulo"'])("reports %s", (placeholder) => {
    expect(scan(placeholder)).toHaveLength(1);
  });
  it("matches names as whole words only", () => {
    expect(scan("const moduloSize = nonmodulo + offMenuOpen;")).toEqual([]);
  });
  it("reports the file, line and match", () => {
    expect(scan('const a = 1;\nconst brand = "Studio Modulo";')).toEqual([
      'site/src/demo.tsx:2: placeholder content "Modulo"',
    ]);
  });
});
