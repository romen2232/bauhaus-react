import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { font } from "../packages/tokens/src/font.ts";

const root = join(import.meta.dirname, "..");
const readme = readFileSync(join(root, "README.md"), "utf8");
const rootScripts: Record<string, string> = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).scripts;
const packageScripts = new Map<string, Record<string, string>>(
  readdirSync(join(root, "packages"))
    .filter((d) => d !== "node_modules")
    .map((d) => JSON.parse(readFileSync(join(root, "packages", d, "package.json"), "utf8")))
    .map((m) => [m.name as string, (m.scripts ?? {}) as Record<string, string>]),
);

const nativeFamilies = Object.values(font).flatMap((f) => Object.values(f.native)).sort();

describe("README", () => {
  it("registers exactly the token font families in the useFonts example", () => {
    const block = readme.match(/useFonts\(\{([\s\S]*?)\}\)/)![1];
    const keys = [...block.matchAll(/"([\w-]+)":/g)].map((m) => m[1]).sort();
    expect(keys).toEqual(nativeFamilies);
  });

  it("has no stale 0.8 text", () => {
    expect(readme).not.toMatch(/React Aria Components|\bin progress|being built in plans/);
  });

  it("lists only dev commands that exist", () => {
    const section = readme.split(/^## Development$/m)[1];
    const block = section.match(/```sh\n([\s\S]*?)```/)![1];
    const commands = block.split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean);
    expect(commands.length).toBeGreaterThan(0);
    for (const command of commands) {
      const words = command.split(/\s+/);
      expect(words[0], command).toBe("pnpm");
      if (words[1] === "vitest") continue; // a binary, not a script
      if (words[1] === "-r") {
        expect([...packageScripts.values()].some((s) => words[2] in s), command).toBe(true);
      } else if (words[1] === "--filter") {
        expect(packageScripts.get(words[2])?.[words[3]], command).toBeDefined();
      } else {
        expect(rootScripts[words[1]], command).toBeDefined();
      }
    }
  });
});
