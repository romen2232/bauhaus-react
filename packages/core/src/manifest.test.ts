import { describe, expect, it } from "vitest";
import { COMPONENTS, NOT_YET_PORTED, PORTED } from "./manifest.ts";

describe("manifest", () => {
  it("lists each component once", () => {
    expect(new Set(COMPONENTS).size).toBe(COMPONENTS.length);
  });

  it("leaves unported everything but the ported list", () => {
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !PORTED.includes(n)));
  });

  it("has the skinned families, ArrowLink, the text primitives and the layout and media primitives ported so far", () => {
    const TEXT_PRIMITIVES = ["DisplayHeading", "HighlightText", "SectionLabel", "QuoteBlock", "BigNumber", "IndexCounter", "NumberStepper", "Wordmark"];
    const LAYOUT_PRIMITIVES = ["Container", "Grid", "RuledList", "StatColumns", "Timeline", "Stepper", "ProgressRule"];
    const MEDIA_PRIMITIVES = ["Avatar", "MediaBlock"];
    const DECORATIONS = ["Shape", "Pattern", "ShapeMosaic", "Ribbon", "Stamp", "SkewBar", "KineticRule", "Composition"];
    const families = ["BottomNav", "Button", "Card", "Checkbox", "Chip", "Footer", "IconButton", "ProjectCard", "RadioGroup", "Select", "StackCard", "Switch", "Tabs", "Tag", "TextArea", "TextField", "TextLink", "TopBar", "DateStrip", "Carousel", "Modal", "MenuOverlay", "ToastRegion", "Table", "BarChart", "LineChart", "DonutChart", "Sparkline", "AudioPlayer"];
    const expected = [...families.flatMap((f) => ["Playful", "Soft", "Swiss"].map((l) => f + l)), "ArrowLink", ...TEXT_PRIMITIVES, ...LAYOUT_PRIMITIVES, ...MEDIA_PRIMITIVES, ...DECORATIONS].sort();
    expect([...PORTED].sort()).toEqual(expected);
    expect([...NOT_YET_PORTED]).toEqual(COMPONENTS.filter((n) => !expected.includes(n)));
  });

  it("only lists ported names that exist", () => {
    for (const n of PORTED) expect(COMPONENTS).toContain(n);
  });
});
