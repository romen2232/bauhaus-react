import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { font } from "../packages/tokens/src/font.ts";

const root = join(import.meta.dirname, "..");
const readme = readFileSync(join(root, "README.md"), "utf8");
const webReadme = readFileSync(join(root, "packages/react/README.md"), "utf8");
const nativeReadme = readFileSync(join(root, "packages/react-native/README.md"), "utf8");
const manifest = (dir: string) => JSON.parse(readFileSync(join(root, dir, "package.json"), "utf8"));
const webPkg = manifest("packages/react");
const nativePkg = manifest("packages/react-native");
const rootPkg = manifest(".");

const floor = (range: string) => range.match(/\d+\.\d+\.\d+/)![0];
const matrix = (text: string): Map<string, string> => {
  const section = text.split(/^## Support matrix$/m)[1]?.split(/^## /m)[0] ?? "";
  return new Map(
    section
      .split("\n")
      .filter((l) => l.startsWith("|") && !/^\|[\s|:-]+\|$/.test(l))
      .map((l) => l.split("|").map((c) => c.trim()))
      .map((cells) => [cells[1], cells[2]] as [string, string]),
  );
};
const firstVersion = (cell: string) => cell.match(/\d+\.\d+\.\d+/)?.[0];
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
    const block = nativeReadme.match(/useFonts\(\{([\s\S]*?)\}\)/)![1];
    const keys = [...block.matchAll(/"([\w-]+)":/g)].map((m) => m[1]).sort();
    expect(keys).toEqual(nativeFamilies);
  });

  it("has no stale 0.8 text", () => {
    expect(readme).not.toMatch(/React Aria Components|\bin progress|being built in plans/);
  });

  it("lists only dev commands that exist", () => {
    const section = readme.split(/^## Contributing$/m)[1];
    const block = section.match(/```sh\n([\s\S]*?)```/)![1];
    const commands = block.split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean);
    expect(commands.length).toBeGreaterThan(0);
    for (const command of commands) {
      const words = command.split(/\s+/);
      expect(words[0], command).toBe("pnpm");
      if (words[1] === "install" || words[1] === "vitest") continue; // a pnpm builtin or a binary, not a script
      if (words[1] === "-r") {
        expect([...packageScripts.values()].some((s) => words[2] in s), command).toBe(true);
      } else if (words[1] === "--filter") {
        expect(packageScripts.get(words[2])?.[words[3]], command).toBeDefined();
      } else {
        expect(rootScripts[words[1]], command).toBeDefined();
      }
    }
  });

  it("keeps per-package READMEs for both published packages", () => {
    expect(webReadme).toMatch(/^# bauhaus-react$/m);
    expect(nativeReadme).toMatch(/^# bauhaus-react-native$/m);
  });
});

describe("support matrix", () => {
  const web = matrix(webReadme);
  const native = matrix(nativeReadme);

  it("web README lists React, Tailwind CSS and TypeScript", () => {
    expect([...web.keys()]).toEqual(expect.arrayContaining(["React", "Tailwind CSS", "TypeScript"]));
  });

  it("native README lists React, React Native, Expo SDK, Reanimated, react-native-svg and TypeScript", () => {
    expect([...native.keys()]).toEqual(
      expect.arrayContaining(["React", "React Native", "Expo SDK", "Reanimated", "react-native-svg", "TypeScript"]),
    );
  });

  it("web versions equal the peerDependencies floors", () => {
    expect(firstVersion(web.get("React")!)).toBe(floor(webPkg.peerDependencies.react));
    expect(firstVersion(web.get("Tailwind CSS")!)).toBe(floor(webPkg.peerDependencies.tailwindcss));
  });

  it("native versions equal the peerDependencies floors", () => {
    const peers = nativePkg.peerDependencies;
    expect(firstVersion(native.get("React")!)).toBe(floor(peers.react));
    expect(firstVersion(native.get("React Native")!)).toBe(floor(peers["react-native"]));
    expect(firstVersion(native.get("Reanimated")!)).toBe(floor(peers["react-native-reanimated"]));
    expect(firstVersion(native.get("react-native-svg")!)).toBe(floor(peers["react-native-svg"]));
  });

  it("Expo SDK matches the major tested by the native package", () => {
    expect(native.get("Expo SDK")).toContain(`SDK ${floor(nativePkg.devDependencies.expo).split(".")[0]}`);
  });

  it("TypeScript floor is the older compiler the CI consumer check uses", () => {
    const [major, minor] = floor(rootPkg.devDependencies.typescript5).split(".");
    expect(firstVersion(web.get("TypeScript")!)?.startsWith(`${major}.${minor}.`)).toBe(true);
    expect(firstVersion(native.get("TypeScript")!)?.startsWith(`${major}.${minor}.`)).toBe(true);
  });
});

describe("toast options", () => {
  it.each([
    ["web", webReadme],
    ["native", nativeReadme],
  ])("%s README documents dismissible and timeout: 0", (_platform, text) => {
    expect(text).toContain("`dismissible`");
    expect(text).toContain("`timeout: 0`");
  });
});
