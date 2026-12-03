import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const dir = join(import.meta.dirname, "../packages/react-native");
const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));

const walk = (d: string): string[] =>
  readdirSync(d).flatMap((name) => {
    const full = join(d, name);
    if (name === "__tests__" || /\.test\./.test(name)) return [];
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
const sources = walk(join(dir, "src")).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readFileSync(f, "utf8"));

describe("react-native peer dependencies", () => {
  it("states the Expo SDK 58 floor for every peer", () => {
    expect(pkg.peerDependencies).toEqual({
      react: "^19.0.0",
      "react-native": ">=0.88.0",
      "react-native-reanimated": "^4.7.0",
      "react-native-svg": "^15.16.0",
    });
  });
  it("declares only peers the source imports", () => {
    for (const peer of Object.keys(pkg.peerDependencies).filter((p) => p !== "react")) {
      expect(sources.some((s) => s.includes(`from "${peer}"`)), peer).toBe(true);
    }
  });
});
