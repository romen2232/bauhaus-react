import { describe, expect, it } from "vitest";
import { hasChangeset, needsChangeset } from "./check-changeset.ts";

describe("changeset requirement", () => {
  it("requires one for published package source", () =>
    expect(needsChangeset(["packages/react/src/Button.tsx"])).toBe(true));
  it("requires one for bundled private packages", () =>
    expect(needsChangeset(["packages/core/src/tabs/state.ts", "packages/tokens/src/color.ts"])).toBe(true));
  it("does not require one for site, docs, CI, apps or tests", () =>
    expect(needsChangeset(["site/src/App.tsx", ".github/workflows/ci.yml", "apps/expo-smoke/App.tsx", "packages/react/src/Button.test.tsx", "packages/react/src/Button.stories.tsx", "README.md"])).toBe(false));
  it("detects a changeset file but not the config or README", () => {
    expect(hasChangeset([".changeset/brave-lions-dance.md"])).toBe(true);
    expect(hasChangeset([".changeset/config.json", ".changeset/README.md"])).toBe(false);
  });
});
