import { describe, expect, it } from "vitest";
import { COMPONENTS, NOT_YET_PORTED, PORTED } from "./manifest.ts";

describe("manifest", () => {
  it("leaves unported everything but the ported list", () => {
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !PORTED.includes(n)));
  });

  it("has Button, Card, Chip, IconButton, ProjectCard, StackCard, Tag, TextLink and ArrowLink ported so far", () => {
    const families = ["Button", "Card", "Chip", "IconButton", "ProjectCard", "StackCard", "Tag", "TextLink"];
    const expected = [...families.flatMap((f) => ["Playful", "Soft", "Swiss"].map((l) => f + l)), "ArrowLink"].sort();
    expect([...PORTED].sort()).toEqual(expected);
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !expected.includes(n)));
  });

  it("only lists ported names that exist", () => {
    for (const n of PORTED) expect(COMPONENTS).toContain(n);
  });
});
