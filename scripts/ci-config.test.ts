import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const root = join(import.meta.dirname, "..");
const read = (path: string) => readFileSync(join(root, path), "utf8");
const manifest = (dir: string) => JSON.parse(read(join(dir, "package.json")));
const workflows = readdirSync(join(root, ".github/workflows")).map((file) => [file, read(`.github/workflows/${file}`)] as const);

describe("workflows", () => {
  // `pnpm exec` only finds binaries of direct dependencies; a transitive one fails with "Command not found".
  it("declares playwright in the package that runs `exec playwright`", () => {
    expect(read(".github/workflows/ci.yml")).toContain("pnpm --filter bauhaus-react exec playwright");
    expect(manifest("packages/react").devDependencies.playwright).toBeDefined();
  });

  // The Expo app reads the built types of bauhaus-react-native, so its check must run after that build.
  it("type-checks the Expo smoke app after the native build", () => {
    const ci = read(".github/workflows/ci.yml");
    const build = ci.indexOf("- run: pnpm --filter bauhaus-react-native build");
    const check = ci.indexOf("- run: pnpm --filter expo-smoke typecheck:app");
    expect(manifest("apps/expo-smoke").scripts["typecheck:app"]).toBe("tsc --noEmit");
    expect(build).toBeGreaterThan(-1);
    expect(check).toBeGreaterThan(build);
  });

  // action-setup rejects a `version` input that is not identical to packageManager.
  it.each(workflows)("%s leaves the pnpm version to packageManager", (_file, yaml) => {
    expect(manifest(".").packageManager).toMatch(/^pnpm@/);
    expect(yaml).not.toMatch(/pnpm\/action-setup@\S+\s+with:\s+version:/);
  });
});

describe("published files", () => {
  it.each(["packages/react", "packages/react-native"])("%s ships its CHANGELOG", (dir) => {
    expect(manifest(dir).files).toContain("CHANGELOG.md");
  });
});
