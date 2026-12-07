import { describe, expect, it } from "vitest";
import { findPackProblems } from "./check-pack.ts";

const ok = ["package.json", "README.md", "LICENSE", "CHANGELOG.md", "dist/index.js", "dist/index.d.ts"];

describe("findPackProblems", () => {
  it("passes an allowed file set", () => expect(findPackProblems(ok, { name: "bauhaus-react" })).toEqual([]));
  it("rejects files outside the allow-list", () =>
    expect(findPackProblems([...ok, "src/index.ts", "dist/Button.test.js"], { name: "bauhaus-react" })).toEqual([
      "bauhaus-react: unexpected file in tarball: src/index.ts",
      "bauhaus-react: unexpected file in tarball: dist/Button.test.js",
    ]));
  it("rejects private workspace deps", () =>
    expect(findPackProblems(ok, { name: "bauhaus-react-native", dependencies: { "@bauhaus/core": "workspace:*" } })).toEqual([
      "bauhaus-react-native: private package in dependencies: @bauhaus/core",
    ]));
  it("requires README, LICENSE and CHANGELOG", () =>
    expect(findPackProblems(["package.json", "dist/index.js"], { name: "x" })).toEqual([
      "x: missing README.md",
      "x: missing LICENSE",
      "x: missing CHANGELOG.md",
    ]));
});
