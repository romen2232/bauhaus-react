import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { FOCUS_RING } from "../lib/styles.js";
import type { SlotRecipe } from "@bauhaus/core";
import { groupInvalid, toClassName, withoutInvalid } from "./to-class-name.js";

describe("class-map.ts", () => {
  it("builds no class from a template string (Tailwind must read literals)", () => {
    const source = readFileSync(join(import.meta.dirname, "class-map.ts"), "utf8");
    expect(source).not.toContain("${");
  });
});

describe("toClassName", () => {
  it("aligns items on the baseline", () => {
    expect(toClassName({ box: { layout: "row", align: "baseline" }, focusRing: false }).split(" ")).toContain("items-baseline");
  });

  it("maps a token background and the focus ring", () => {
    const cls = toClassName({ box: { bg: "ink" }, focusRing: true });
    expect(cls).toContain("bg-bh-ink");
    for (const c of FOCUS_RING.split(" ")) expect(cls).toContain(c);
  });

  it("omits the focus ring when the recipe does not ask for it", () => {
    expect(toClassName({ box: { bg: "ink" }, focusRing: false })).not.toContain("focus-visible");
  });

  it("maps size, radius, type and border tokens", () => {
    const cls = toClassName({
      box: { h: 11, px: 6, radius: "full", text: "sm", uppercase: true, tracking: "wide", border: { width: 2, color: "ink" } },
      focusRing: false,
    }).split(" ");
    expect(cls).toEqual(expect.arrayContaining(["h-11", "px-6", "rounded-full", "text-sm", "uppercase", "tracking-wide", "border-2", "border-bh-ink"]));
  });

  it("maps hover, lift, motion and dim", () => {
    const cls = toClassName({ box: {}, hover: { bg: "charcoal" }, lift: true, motion: "colors", dim: true, focusRing: false });
    expect(cls).toContain("hover:bg-bh-charcoal");
    expect(cls).toContain("motion-safe:hover:-translate-x-0.5");
    expect(cls).toContain("motion-safe:transition-colors");
    expect(cls).toContain("cursor-not-allowed opacity-50");
  });

  it("maps a darken hover to the Soft colour-mix class", () => {
    expect(toClassName({ box: {}, hover: { darken: "red" }, focusRing: false })).toContain("color-mix(in_srgb,var(--color-bh-red)_90%,var(--color-bh-paper))");
  });
});

describe("toClassName: multi-slot keys", () => {
  it("maps layout and vertical padding tokens", () => {
    const cls = toClassName({ box: { layout: "row", py: 1 }, focusRing: false }).split(" ");
    expect(cls).toEqual(expect.arrayContaining(["flex", "py-1"]));
  });

  it("maps a group-driven hover colour", () => {
    expect(toClassName({ box: {}, hoverFrom: "group", hover: { fg: "red" }, focusRing: false })).toContain("group-hover:text-bh-red");
  });

  it("marks a slot as a group", () => {
    expect(toClassName({ box: {}, group: true, focusRing: false }).split(" ")).toContain("group");
  });

  it("maps the current state to aria-current variants", () => {
    expect(toClassName({ box: {}, current: { bg: "yellow" }, focusRing: false })).toContain("aria-[current=page]:bg-bh-yellow");
  });

  it("puts a border on one side only", () => {
    const cls = toClassName({ box: { borderSide: "top", border: { width: 1, color: "rule" } }, focusRing: false }).split(" ");
    expect(cls).toContain("border-t");
    expect(cls).toContain("border-bh-rule");
    expect(cls).not.toContain("border");
  });
});

describe("toClassName: small controls", () => {
  it("maps an inline row, a square size, a no-shrink flag and the xl text step", () => {
    const cls = toClassName({ box: { layout: "inlineRow", size: 3.5, shrink0: true, text: "xl", px: 3 }, focusRing: false }).split(" ");
    expect(cls).toEqual(expect.arrayContaining(["inline-flex", "items-center", "size-3.5", "shrink-0", "text-xl", "px-3"]));
    expect(cls).not.toContain("justify-center");
  });

  it("lifts on hover without the press-in when lift is \"hover\"", () => {
    const cls = toClassName({ box: {}, lift: "hover", focusRing: false });
    expect(cls).toContain("hover:shadow-bh-hard");
    expect(cls).not.toContain("active:shadow-none");
  });
});


describe("toClassName: links", () => {
  it("maps underline, no-underline and a hover underline to literal classes", () => {
    expect(toClassName({ box: { underline: { thickness: 2, offset: 4 } }, focusRing: false }).split(" ")).toEqual(
      expect.arrayContaining(["underline", "decoration-2", "underline-offset-4"]),
    );
    expect(toClassName({ box: { noUnderline: true }, focusRing: false })).toBe("no-underline");
    expect(toClassName({ box: {}, hover: { underline: { thickness: 1, offset: 4 } }, focusRing: false }).split(" ")).toEqual(
      expect.arrayContaining(["hover:underline", "decoration-1", "underline-offset-4"]),
    );
    expect(toClassName({ box: { underline: undefined }, hover: { underline: { offset: 4 } }, focusRing: false })).not.toContain("decoration");
  });

  it("maps the text-flow layout, inline-block, the em gap, charcoal hover text and the transform motion", () => {
    expect(toClassName({ box: { layout: "inline", gap: 2 }, focusRing: false })).toBe("inline-flex items-baseline gap-2");
    expect(toClassName({ box: { layout: "inlineBlock" }, motion: "transform", focusRing: false })).toBe(
      "inline-block motion-safe:transition-transform motion-safe:duration-150",
    );
    expect(toClassName({ box: { gapEm: 0.25 }, focusRing: false })).toBe("gap-[0.25em]");
    expect(toClassName({ box: {}, hover: { fg: "charcoal" }, focusRing: false })).toBe("hover:text-bh-charcoal");
  });

  it("maps the larger text steps and tight tracking", () => {
    const cls = (text: "lg" | "3xl" | "6xl" | "8xl") => toClassName({ box: { text }, focusRing: false });
    expect([cls("lg"), cls("3xl"), cls("6xl"), cls("8xl")]).toEqual(["text-lg", "text-3xl", "text-6xl", "text-8xl"]);
    expect(toClassName({ box: { tracking: "tight" }, focusRing: false })).toBe("tracking-tight");
  });
});

describe("toClassName: cards", () => {
  const split = (c: string) => c.split(" ").sort();

  it("maps a column layout, a static hard shadow and a lifted hard shadow without press-in", () => {
    expect(toClassName({ box: { layout: "column" }, shadow: "hard", focusRing: false })).toBe("flex flex-col shadow-bh-hard");
    expect(split(toClassName({ box: {}, shadow: "hard", lift: true, focusRing: false }))).toEqual(
      split(
        "shadow-bh-hard hover:shadow-bh-hard-lg motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5",
      ),
    );
  });

  it("maps bottom and top borders, and a hover border", () => {
    expect(toClassName({ box: { borderSide: "bottom", border: { width: 2, color: "ink" } }, focusRing: false })).toBe("border-b-2 border-bh-ink");
    expect(toClassName({ box: { borderSide: "top", border: { width: 1, color: "rule" } }, focusRing: false })).toBe("border-t border-bh-rule");
    expect(toClassName({ box: {}, hover: { border: "ink" }, focusRing: false })).toBe("hover:border-bh-ink");
  });

  it("maps padding, alignment, grow and absolute positioning to literals", () => {
    expect(split(toClassName({ box: { p: 4, pt: 6, pb: 6, pl: 6, pr: 4 }, focusRing: false }))).toEqual(
      ["p-4", "pt-6", "pb-6", "pl-6", "pr-4"].sort(),
    );
    expect(split(toClassName({ box: { layout: "row", align: "center", self: "center", grow: true, overflowHidden: true, position: "relative" }, focusRing: false }))).toEqual(
      ["flex", "items-center", "self-center", "flex-1", "overflow-hidden", "relative"].sort(),
    );
    expect(split(toClassName({ box: { position: { absolute: { top: 0, bottom: 0, left: 0 } }, w: 2 }, focusRing: false }))).toEqual(
      ["absolute", "inset-y-0", "left-0", "w-2"].sort(),
    );
    expect(toClassName({ box: { w: 0.5 }, focusRing: false })).toBe("w-0.5");
  });

  it("maps the display tracking", () => {
    expect(toClassName({ box: { tracking: "display" }, focusRing: false })).toBe("tracking-[-0.03em]");
  });

  it("maps a large hover lift without a static shadow", () => {
    expect(split(toClassName({ box: {}, lift: "large", focusRing: false }))).toEqual(
      split(
        "hover:shadow-bh-hard-lg motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1",
      ),
    );
  });

  it("maps group-hover underline and ink text, and card layout literals", () => {
    expect(
      split(toClassName({ box: {}, hoverFrom: "group", hover: { fg: "ink", underline: { thickness: 1, offset: 4 } }, focusRing: false })),
    ).toEqual(split("group-hover:text-bh-ink group-hover:underline decoration-1 underline-offset-4"));
    expect(
      split(toClassName({ box: { layout: "row", align: "end", justify: "center", h: 40, p: 6, gap: 3, minH: 96, mtAuto: true, grayscale: true, text: "2xl", weight: "extrabold", leading: "none" }, focusRing: false })),
    ).toEqual(
      split("flex items-end justify-center h-40 p-6 gap-3 min-h-96 mt-auto grayscale text-2xl font-extrabold leading-none"),
    );
    expect(split(toClassName({ box: { position: { absolute: { top: 4, left: 4 } } }, focusRing: false }))).toEqual(["absolute", "left-4", "top-4"]);
  });

  it("maps bar layout, spacing and single-side borders", () => {
    expect(
      split(toClassName({ box: { layout: "row", align: "center", justify: "around", gap: 1, minW: 11, px: 3, pt: 2, pb: 3, mlAuto: true, mtNegPx: true }, focusRing: false })),
    ).toEqual(split("flex items-center justify-around gap-1 min-w-11 px-3 pt-2 pb-3 ml-auto -mt-px").sort());
    expect(split(toClassName({ box: { py: 3, gap: 6 }, focusRing: false }))).toEqual(["gap-6", "py-3"]);
    expect(split(toClassName({ box: { borderSide: "notTop", border: { width: 1, color: "rule" } }, focusRing: false }))).toEqual(
      ["border-b", "border-bh-rule", "border-x"],
    );
    expect(split(toClassName({ box: { borderSide: "top", border: { width: 1, color: "transparent" } }, focusRing: false }))).toEqual(
      ["border-t", "border-transparent"],
    );
  });

  it("maps side radii, py-2 and hover and current colours", () => {
    expect(split(toClassName({ box: { radius: "soft", radiusSide: "top" }, focusRing: false }))).toEqual(["rounded-t-bh-soft"]);
    expect(split(toClassName({ box: { radius: "soft", radiusSide: "bottom" }, focusRing: false }))).toEqual(["rounded-b-bh-soft"]);
    expect(
      split(
        toClassName({
          box: {},
          hover: { fg: "ink" },
          current: { fg: "paper", border: { width: 1, color: "ink" }, dot: "yellow" },
          focusRing: false,
        }),
      ),
    ).toEqual(split("hover:text-bh-ink aria-[current=page]:text-bh-paper aria-[current=page]:border-bh-ink"));
    expect(toClassName({ box: {}, hover: { fg: "paper" }, focusRing: false })).toBe("hover:text-bh-paper");
    expect(toClassName({ box: {}, current: { bg: "yellow", fg: "ink" }, focusRing: false })).toContain("aria-[current=page]:text-bh-ink");
  });
});

describe("toClassName: field states", () => {
  it("maps a state background to a data attribute variant", () => {
    expect(toClassName({ box: {}, on: { checked: { bg: "ink" } }, focusRing: false })).toContain("data-[checked]:bg-bh-ink");
  });

  it("uses the group variant with onFrom group", () => {
    const cls = toClassName({ box: {}, on: { checked: { bg: "ink" } }, onFrom: "group", focusRing: false });
    expect(cls).toContain("group-data-[checked]:bg-bh-ink");
    expect(cls).not.toMatch(/(^| )data-\[checked\]/);
  });

  it("maps a state border colour without a width", () => {
    expect(toClassName({ box: {}, on: { invalid: { border: { width: 2, color: "red" } } }, focusRing: false })).toContain("data-[invalid]:border-bh-red");
  });

  it("maps a state text colour and opacity", () => {
    const cls = toClassName({ box: {}, on: { placeholder: { fg: "mutedText" }, disabled: { opacity: 50 } }, focusRing: false });
    expect(cls).toContain("data-[placeholder]:text-bh-muted-text");
    expect(cls).toContain("data-[disabled]:opacity-50");
  });
});

describe("toClassName: text field boxes", () => {
  it("maps full width, margins, start alignment and a reset of uppercase", () => {
    const cls = toClassName({ box: { w: "full", ml: 1, mt: 1.5, align: "start", uppercase: false }, focusRing: false });
    expect(cls.split(" ").sort()).toEqual(["items-start", "ml-1", "mt-1.5", "normal-case", "w-full"]);
  });

  it("maps the sizes and paddings text fields use", () => {
    const cls = toClassName({ box: { size: 3, px: 5, py: 3, minH: 24 }, focusRing: false });
    expect(cls.split(" ").sort()).toEqual(["min-h-24", "px-5", "py-3", "size-3"]);
    expect(toClassName({ box: { px: 0, size: 2 }, focusRing: false }).split(" ").sort()).toEqual(["px-0", "size-2"]);
  });
});

describe("toClassName: toggle boxes", () => {
  it("maps the half-step margins, the sizes and the fixed track dimensions toggles use", () => {
    expect(toClassName({ box: { mt: 0.5, ml: 0.5, size: 6 }, focusRing: false }).split(" ").sort()).toEqual(["ml-0.5", "mt-0.5", "size-6"]);
    expect(toClassName({ box: { h: 7, w: 12 }, focusRing: false }).split(" ").sort()).toEqual(["h-7", "w-12"]);
    expect(toClassName({ box: { h: 6, w: 11 }, focusRing: false }).split(" ").sort()).toEqual(["h-6", "w-11"]);
    expect(toClassName({ box: { size: 4 }, focusRing: false })).toBe("size-4");
  });

  it("maps the medium radius", () => {
    expect(toClassName({ box: { radius: "md" }, focusRing: false })).toBe("rounded-md");
  });

  it("maps a checked horizontal shift to a translate literal", () => {
    expect(toClassName({ box: {}, on: { checked: { translateX: 24 } }, focusRing: false })).toBe("data-[checked]:translate-x-6");
  });

  it("maps a checked text colour with the paper white token", () => {
    expect(toClassName({ box: {}, on: { checked: { bg: "ink", fg: "paperWhite" } }, focusRing: false })).toBe("data-[checked]:bg-bh-ink data-[checked]:text-bh-paper-white");
  });
});

describe("toClassName: radio group boxes", () => {
  it("maps the 2.5 dot size", () => {
    expect(toClassName({ box: { size: 2.5, radius: "full" }, focusRing: false }).split(" ").sort()).toEqual(["rounded-full", "size-2.5"]);
  });

  it("maps the horizontal state read from the group root to its flex literals", () => {
    const cls = toClassName({ box: { layout: "column", gap: 3 }, on: { horizontal: { layout: "row", wrap: true, gapX: 6 } }, onFrom: "group", focusRing: false });
    expect(cls.split(" ").sort()).toEqual([
      "flex",
      "flex-col",
      "gap-3",
      "group-data-[orientation=horizontal]:flex-row",
      "group-data-[orientation=horizontal]:flex-wrap",
      "group-data-[orientation=horizontal]:gap-x-6",
    ]);
  });
});

describe("toClassName: select boxes", () => {
  it("maps a trigger row that spreads its children to the two ends", () => {
    const cls = toClassName({ box: { layout: "row", align: "center", justify: "between" }, focusRing: false });
    expect(cls.split(" ").sort()).toEqual(["flex", "items-center", "justify-between"]);
  });

  it("maps the 1 unit padding and the 2 unit left margin", () => {
    expect(toClassName({ box: { p: 1, ml: 2 }, focusRing: false }).split(" ").sort()).toEqual(["ml-2", "p-1"]);
  });

  it("maps the focused and selected option states and a focused text colour", () => {
    expect(toClassName({ box: {}, on: { focused: { bg: "charcoal", fg: "paper" }, selected: { fg: "ink" } }, focusRing: false }).split(" ").sort()).toEqual([
      "data-[focused]:bg-bh-charcoal",
      "data-[focused]:text-bh-paper",
      "data-[selected]:text-bh-ink",
    ]);
  });

  it("maps a placeholder colour to the data attribute the value sets", () => {
    expect(toClassName({ box: {}, on: { placeholder: { fg: "charcoal" } }, focusRing: false })).toBe("data-[placeholder]:text-bh-charcoal");
  });
});

describe("toClassName: overlay and table vocabulary", () => {
  it("maps bg with alpha", () => {
    expect(toClassName({ box: { bg: "ink", alpha: 60 }, focusRing: false })).toContain("bg-bh-ink/60");
  });
  it("maps maxW, wrap, textAlign and tabular", () => {
    expect(toClassName({ box: { maxW: "2xl" }, focusRing: false })).toContain("max-w-2xl");
    expect(toClassName({ box: { wrap: true }, focusRing: false })).toContain("flex-wrap");
    const cls = toClassName({ box: { textAlign: "end", tabular: true }, focusRing: false });
    expect(cls).toContain("text-end");
    expect(cls).toContain("tabular-nums");
  });
  it("maps the large hard shadow", () => {
    expect(toClassName({ box: {}, shadow: "hardLg", focusRing: false })).toContain("shadow-bh-hard-lg");
  });
  it("maps positional states", () => {
    expect(toClassName({ box: {}, at: { odd: { bg: "paper", alpha: 50 } }, focusRing: false })).toContain("odd:bg-bh-paper/50");
    expect(toClassName({ box: {}, at: { last: { border: { width: 0 } } }, focusRing: false })).toContain("last:border-b-0");
  });
  it("maps a ring, a mixed placeholder colour and a 2px top rule", () => {
    expect(toClassName({ box: {}, on: { invalid: { ring: { width: 2, color: "red" } } }, focusRing: false })).toBe("data-[invalid]:ring-2 data-[invalid]:ring-bh-red");
    expect(toClassName({ box: {}, on: { invalid: { ring: { width: 2, color: "red" } } }, onFrom: "group", focusRing: false })).toBe("group-data-[invalid]:ring-2 group-data-[invalid]:ring-bh-red");
    expect(toClassName({ box: {}, on: { placeholder: { fg: "charcoal", fgMix: "softPlaceholder" } }, focusRing: false })).toBe(
      "data-[placeholder]:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]",
    );
    expect(toClassName({ box: { border: { width: 1, color: "rule" }, borderSide: "notTop", ruleTop: { width: 2, color: "ink" } }, focusRing: false }).split(" ")).toEqual(
      expect.arrayContaining(["border-x", "border-b", "border-bh-rule", "border-t-2", "border-t-bh-ink"]),
    );
  });
  it("splits the invalid style off a slot for group-read skins", () => {
    const slot: SlotRecipe = { box: {}, on: { checked: { bg: "ink" }, invalid: { border: { width: 1, color: "accent" } } }, focusRing: false };
    expect(toClassName(withoutInvalid(slot))).toBe("data-[checked]:bg-bh-ink");
    expect(groupInvalid(slot)).toBe("group-data-[invalid]:border-bh-accent");
  });
});

it("maps inline-end padding to pe-*", () => {
  expect(toClassName({ box: { pe: 5 }, focusRing: false })).toBe("pe-5");
});

const sorted = (c: string) => c.split(" ").sort();

it("maps a decoration bleeding off the trailing top corner to logical, negative offsets", () => {
  expect(sorted(toClassName({ box: { position: { absolute: { top: -8, end: -8 } }, size: 20, radius: "full" }, focusRing: false }))).toEqual(
    ["-end-8", "-top-8", "absolute", "rounded-full", "size-20"].sort(),
  );
});

it("maps the card padding and cap height", () => {
  expect(sorted(toClassName({ box: { p: 6, pe: 16, h: 3 }, focusRing: false }))).toEqual(["h-3", "p-6", "pe-16"]);
});

it("maps wrapAnywhere to overflow-wrap: anywhere", () => {
  // `wrap-anywhere` only exists from Tailwind 4.1; the peer range starts at 4.0.
  expect(sorted(toClassName({ box: { wrapAnywhere: true }, focusRing: false }))).toEqual(["[overflow-wrap:anywhere]"]);
});
