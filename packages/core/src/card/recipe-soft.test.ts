import { color } from "@bauhaus/tokens";
import type { ColorToken } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { dateStripSoftRecipe } from "../date-strip/recipe-soft.ts";
import { textFieldPartsRecipe } from "../field/parts.ts";
import { switchSoftRecipe } from "../switch/recipe-soft.ts";
import { cardSoftRecipe } from "./recipe-soft.ts";

const hex = (t: ColorToken | "transparent" | undefined): string => {
  if (t === undefined || t === "transparent" || t === "accent") throw new Error(`no solid colour: ${String(t)}`);
  return color[t];
};
const luminance = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
};

const card = cardSoftRecipe({ linked: false });
const linked = cardSoftRecipe({ linked: true });
const hoverBg = (() => {
  const h = linked.root.hover;
  if (!h || "darken" in h || !h.bg) throw new Error("linked CardSoft needs a solid hover background");
  return h.bg;
})();

describe("CardSoft shape", () => {
  it("is a light rounded surface with a 1px charcoal outline, so it reads on paper, sand and white", () => {
    expect(card.root.box).toMatchObject({ radius: "soft", bg: "paper", fg: "ink", border: { width: 1, color: "charcoal" }, overflowHidden: true });
    for (const ground of ["paper", "sand", "paperWhite"] as const) {
      expect(contrast(hex(card.root.box.border?.color), color[ground])).toBeGreaterThanOrEqual(3);
    }
  });

  it("draws the header as a solid charcoal block with paper text", () => {
    expect(card.header.box).toMatchObject({ bg: "charcoal", fg: "paper", position: "relative", overflowHidden: true });
  });

  it("puts one hidden red circle on the header's trailing top corner, clear of the header text", () => {
    const { box } = card.decor;
    expect(box).toMatchObject({ radius: "full", bg: "red", hidden: true, position: { absolute: { top: -8, end: -8 } } });
    // The part of the circle inside the header (size + negative offset) must fit in its end padding.
    const absolute = box.position !== undefined && box.position !== "relative" ? box.position.absolute : {};
    const visible = (box.size ?? 0) + (absolute.end ?? 0);
    expect(visible).toBeGreaterThan(0);
    expect(card.header.box.pe).toBeGreaterThan(visible);
  });

  it("lets header text wrap anywhere, so one unbreakable word or URL never runs under the circle", () => {
    expect(card.header.box.wrapAnywhere).toBe(true);
  });

  it("caps a header-less card with a hidden charcoal band", () => {
    expect(card.cap.box).toMatchObject({ bg: "charcoal", hidden: true });
    expect(card.cap.box.h).toBeGreaterThan(0);
  });

  it("separates the footer with a 1px charcoal rule", () => {
    expect(card.footer.box).toMatchObject({ borderSide: "top", border: { width: 1, color: "charcoal" } });
  });

  it("uses no gradient, shadow or lift (P9)", () => {
    for (const r of [card, linked]) for (const slot of Object.values(r)) {
      expect(slot.shadow).toBeUndefined();
      expect(slot.lift).toBeFalsy();
    }
  });
});

describe("CardSoft contrast (WCAG AA)", () => {
  const surface = hex(card.root.box.bg);
  const surfaces = { rest: surface, hover: hex(hoverBg) };

  it("header text on the header block is at least 4.5:1", () => {
    expect(contrast(hex(card.header.box.fg), hex(card.header.box.bg))).toBeGreaterThanOrEqual(4.5);
  });

  it.each(Object.entries(surfaces))("body and footer text on the %s surface are at least 4.5:1", (_s, bg) => {
    expect(contrast(hex(card.root.box.fg), bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(hex(card.footer.box.fg ?? card.root.box.fg), bg)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(Object.entries(surfaces))("a Soft field description on the %s surface is at least 4.5:1", (_s, bg) => {
    expect(contrast(hex(textFieldPartsRecipe("soft").description.box.fg), bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("a neutral switch's on-track is at least 3:1 against the body", () => {
    const track = switchSoftRecipe({ tone: "neutral" }).track;
    expect(contrast(hex(track.on?.checked?.bg), surface)).toBeGreaterThanOrEqual(3);
  });

  it("a selected date is at least 3:1 against the body, and its numerals 4.5:1 on it", () => {
    const selected = dateStripSoftRecipe().day.on?.selected;
    expect(contrast(hex(selected?.bg), surface)).toBeGreaterThanOrEqual(3);
    expect(contrast(hex(selected?.fg), hex(selected?.bg))).toBeGreaterThanOrEqual(4.5);
  });

  it("the hover outline is at least 3:1 against the hover surface", () => {
    const h = linked.root.hover;
    expect(h && !("darken" in h) && h.border).toBeTruthy();
    if (h && !("darken" in h)) expect(contrast(hex(h.border), hex(hoverBg))).toBeGreaterThanOrEqual(3);
  });

  it("focus rings are visible: paper on the header block, ink on the body (at least 3:1)", () => {
    expect(contrast(color.paper, hex(card.header.box.bg))).toBeGreaterThanOrEqual(3);
    expect(contrast(color.ink, surface)).toBeGreaterThanOrEqual(3);
  });
});
