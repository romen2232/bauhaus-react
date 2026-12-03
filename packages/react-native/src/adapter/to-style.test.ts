import type { SlotRecipe } from "@bauhaus/core";
import { toStyle } from "./to-style";

const rest = { pressed: false, reducedMotion: false };
const pressed = { pressed: true, reducedMotion: false };

describe("toStyle", () => {
  it("maps size and radius tokens to numbers", () => {
    const { container } = toStyle({ box: { h: 11, px: 6, radius: "full" }, focusRing: true }, rest);
    expect(container).toEqual({ height: 44, paddingHorizontal: 24, borderRadius: 9999 });
  });

  it("centres content for inlineCenter and maps gap", () => {
    const { container } = toStyle({ box: { layout: "inlineCenter", gap: 2 }, focusRing: false }, rest);
    expect(container).toEqual({ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8 });
  });

  it("maps label type tokens: letterSpacing is em times the font size", () => {
    const { label } = toStyle({ box: { text: "label11", tracking: "label", uppercase: true }, focusRing: false }, rest);
    expect(label.fontSize).toBe(11);
    expect(label.lineHeight).toBe(16);
    expect(label.letterSpacing).toBeCloseTo(1.1);
    expect(label.textTransform).toBe("uppercase");
  });

  it("uses the registered family name and never fontWeight for a mapped font", () => {
    const { label } = toStyle({ box: { font: "display", weight: "bold" }, focusRing: false }, rest);
    expect(label.fontFamily).toBe("Outfit-Bold");
    expect(label).not.toHaveProperty("fontWeight");
  });

  it("maps colours, borders and the accent reference", () => {
    const { container, label } = toStyle(
      { box: { bg: "accent", fg: "ink", border: { width: 2, color: "ink" } }, focusRing: false },
      rest,
    );
    expect(container).toMatchObject({ backgroundColor: "#ea4535", borderWidth: 2, borderColor: "#111111" });
    expect(label.color).toBe("#111111");
  });

  it("darkens the background only while pressed", () => {
    const slot: SlotRecipe = { box: { bg: "blue" }, hover: { darken: "blue" }, focusRing: false };
    expect(toStyle(slot, rest).container.backgroundColor).toBe("#1f5fd8");
    expect(toStyle(slot, pressed).container.backgroundColor).toBe("#1e57c4");
  });

  it("applies hover colours while pressed", () => {
    const slot: SlotRecipe = {
      box: { bg: "transparent", fg: "ink" },
      hover: { bg: "ink", fg: "paperWhite" },
      focusRing: false,
    };
    const { container, label } = toStyle(slot, pressed);
    expect(container.backgroundColor).toBe("#111111");
    expect(label.color).toBe("#ffffff");
  });

  it("lifts with a hard shadow and a translate while pressed", () => {
    const slot: SlotRecipe = { box: { radius: "full" }, lift: true, focusRing: false };
    expect(toStyle(slot, rest).shadow).toBeUndefined();
    const out = toStyle(slot, pressed);
    expect(out.shadow).toMatchObject({ position: "absolute", backgroundColor: "#111111", borderRadius: 9999 });
    expect(out.container.transform).toEqual([{ translateX: -2 }, { translateY: -2 }]);
  });

  it("keeps the shadow but drops the translate with reduce-motion", () => {
    const slot: SlotRecipe = { box: {}, lift: true, focusRing: false };
    const out = toStyle(slot, { pressed: true, reducedMotion: true });
    expect(out.shadow).toBeDefined();
    expect(out.container.transform).toBeUndefined();
  });

  it("dims when disabled", () => {
    expect(toStyle({ box: {}, dim: true, focusRing: true }, rest).container.opacity).toBe(0.5);
  });
});
