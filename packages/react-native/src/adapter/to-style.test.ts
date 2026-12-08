import type { SlotRecipe } from "@bauhaus/core";
import { mixHex } from "@bauhaus/core";
import { accent, color, radius } from "@bauhaus/tokens";
import { toStyle, toStyles } from "./to-style";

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

describe("toStyle: multi-slot keys", () => {
  it("maps padding tokens", () => {
    const { container } = toStyle({ box: { py: 1, p: 6 }, focusRing: false }, rest);
    expect(container).toMatchObject({ paddingVertical: 4, padding: 24 });
  });

  it("maps absolute position", () => {
    const { container } = toStyle({ box: { position: { absolute: { top: 0, left: 0 } } }, focusRing: false }, rest);
    expect(container).toMatchObject({ position: "absolute", top: 0, left: 0 });
  });

  it("applies the current style only when the item is current", () => {
    const slot: SlotRecipe = { box: { bg: "paper" }, current: { bg: "yellow" }, focusRing: false };
    expect(toStyle(slot, rest).container.backgroundColor).toBe("#f4efe6");
    expect(toStyle(slot, { ...rest, current: true }).container.backgroundColor).toBe("#f5b62a");
  });

  it("applies a group hover only while the group is pressed, never for own press", () => {
    const slot: SlotRecipe = { box: { fg: "ink" }, hoverFrom: "group", hover: { fg: "red" }, focusRing: false };
    expect(toStyle(slot, rest).label.color).toBe("#111111");
    expect(toStyle(slot, pressed).label.color).toBe("#111111");
    expect(toStyle(slot, { ...rest, groupPressed: true }).label.color).toBe("#ea4535");
  });

  it("puts a border on one side only", () => {
    const { container } = toStyle({ box: { borderSide: "bottom", border: { width: 1, color: "rule" } }, focusRing: false }, rest);
    expect(container).toMatchObject({ borderBottomWidth: 1 });
    expect(container).not.toHaveProperty("borderWidth");
    expect(container).not.toHaveProperty("borderTopWidth");
  });

  it("draws a `current` decoration in the given text colour, faint at rest and solid while pressed", () => {
    const slot: SlotRecipe = {
      box: { underline: { offset: 4, color: "current", alpha: 40 } },
      hover: { decoration: { color: "current" } },
      focusRing: false,
    };
    expect(toStyle(slot, { ...rest, textColor: "#f4efe6" }).label.textDecorationColor).toBe("rgba(244,239,230,0.4)");
    expect(toStyle(slot, { ...pressed, textColor: "#f4efe6" }).label.textDecorationColor).toBe("#f4efe6");
    // Without a hex text colour the platform default (the text colour itself) applies.
    for (const textColor of [undefined, "tomato"]) {
      expect(toStyle(slot, { ...rest, textColor }).label).not.toHaveProperty("textDecorationColor");
    }
  });

  it("underlines the label", () => {
    const { label } = toStyle({ box: { underline: { thickness: 2, offset: 4 } }, focusRing: false }, rest);
    expect(label.textDecorationLine).toBe("underline");
  });

  it("renders a static hard shadow without a press", () => {
    const { shadow } = toStyle({ box: { radius: "none" }, shadow: "hard", focusRing: false }, rest);
    expect(shadow).toMatchObject({ position: "absolute", left: 4, top: 4, backgroundColor: "#111111" });
  });
});

describe("toStyles", () => {
  it("styles every slot of a recipe", () => {
    const out = toStyles({ root: { box: { px: 2 }, focusRing: false }, label: { box: { fg: "ink" }, focusRing: false } }, rest);
    expect(out.root.container.paddingHorizontal).toBe(8);
    expect(out.label.label.color).toBe("#111111");
  });
});

describe("toStyle: small controls", () => {
  it("lays an inlineRow out as a centred row without centring along the row", () => {
    const { container } = toStyle({ box: { layout: "inlineRow", size: 3.5 }, focusRing: false }, rest);
    expect(container).toEqual({ flexDirection: "row", alignItems: "center", width: 14, height: 14 });
  });

  it("lifts a hover-only lift while pressed", () => {
    const { container, shadow } = toStyle({ box: {}, lift: "hover", focusRing: false }, pressed);
    expect(container.transform).toEqual([{ translateX: -2 }, { translateY: -2 }]);
    expect(shadow).toBeDefined();
  });

  it("has an xl text step", () => {
    expect(toStyle({ box: { text: "xl" }, focusRing: false }, rest).label).toMatchObject({ fontSize: 20, lineHeight: 28 });
  });
});


describe("toStyle: links", () => {
  it("underlines, removes the underline, and underlines on hover only while pressed", () => {
    expect(toStyle({ box: { underline: { thickness: 2, offset: 4 } }, focusRing: false }, rest).label.textDecorationLine).toBe("underline");
    expect(toStyle({ box: { noUnderline: true }, focusRing: false }, rest).label.textDecorationLine).toBe("none");
    const hoverUnderline: SlotRecipe = { box: {}, hover: { underline: { thickness: 1, offset: 4 } }, focusRing: false };
    expect(toStyle(hoverUnderline, rest).label.textDecorationLine).toBeUndefined();
    expect(toStyle(hoverUnderline, pressed).label.textDecorationLine).toBe("underline");
  });

  it("has the larger text steps and tight tracking", () => {
    const { label } = toStyle({ box: { text: "8xl", tracking: "tight" }, focusRing: false }, rest);
    expect(label.fontSize).toBe(96);
    expect(label.letterSpacing).toBeCloseTo(-2.4);
  });

  it("resolves an em gap against the font size", () => {
    expect(toStyle({ box: { text: "xl", gapEm: 0.25 }, focusRing: false }, rest).container.gap).toBe(5);
  });
});

describe("toStyle: cards", () => {
  it("grows a static hard shadow to hardLg while a lifted slot is pressed", () => {
    const card: SlotRecipe = { box: { layout: "column" }, shadow: "hard", lift: true, focusRing: true };
    expect(toStyle(card, rest).shadow).toMatchObject({ left: 4, top: 4 });
    expect(toStyle(card, pressed).shadow).toMatchObject({ left: 6, top: 6 });
    expect(toStyle(card, pressed).container.transform).toEqual([{ translateX: -2 }, { translateY: -2 }]);
  });

  it("does not move a pressed lifted card under reduced motion, but still grows its shadow", () => {
    const card: SlotRecipe = { box: {}, shadow: "hard", lift: true, focusRing: true };
    const s = toStyle(card, { pressed: true, reducedMotion: true });
    expect(s.container.transform).toBeUndefined();
    expect(s.shadow).toMatchObject({ left: 8, top: 8 });
  });

  it("changes the border colour on hover only while pressed", () => {
    const swiss: SlotRecipe = { box: { border: { width: 1, color: "rule" } }, hover: { border: "ink" }, focusRing: true };
    expect(toStyle(swiss, rest).container.borderColor).toBe(color.rule);
    expect(toStyle(swiss, pressed).container.borderColor).toBe(color.ink);
  });

  it("has right padding and a centred self alignment", () => {
    const { container } = toStyle({ box: { pr: 4, self: "center" }, focusRing: false }, rest);
    expect(container).toEqual({ paddingRight: 16, alignSelf: "center" });
  });
});

describe("toStyle: project cards", () => {
  it("grows a large lift to hardLg and moves the card 4px while pressed", () => {
    const slot: SlotRecipe = { box: {}, lift: "large", focusRing: true };
    expect(toStyle(slot, rest).shadow).toBeUndefined();
    expect(toStyle(slot, pressed).container.transform).toEqual([{ translateX: -4 }, { translateY: -4 }]);
    expect(toStyle(slot, pressed).shadow).toMatchObject({ left: 4, top: 4 });
  });

  it("maps min height, auto top margin, grayscale, justify and extrabold", () => {
    const { container, label } = toStyle(
      { box: { minH: 96, mtAuto: true, grayscale: true, justify: "center", text: "2xl", weight: "extrabold", font: "display" }, focusRing: false },
      rest,
    );
    expect(container).toMatchObject({ minHeight: 384, marginTop: "auto", justifyContent: "center", filter: [{ grayscale: 1 }] });
    expect(label).toMatchObject({ fontSize: 24, fontFamily: "Outfit-Black" });
  });

  it("underlines on group hover only while the group is pressed", () => {
    const slot: SlotRecipe = { box: {}, hoverFrom: "group", hover: { underline: { thickness: 1, offset: 4 } }, focusRing: false };
    expect(toStyle(slot, pressed).label.textDecorationLine).toBeUndefined();
    expect(toStyle(slot, { ...rest, groupPressed: true }).label.textDecorationLine).toBe("underline");
  });

  it("scales absolute offsets from spacing units to pixels", () => {
    const { container } = toStyle({ box: { position: { absolute: { top: 4, left: 4, right: 0 } } }, focusRing: false }, rest);
    expect(container).toEqual({ position: "absolute", top: 16, left: 16, right: 0 });
  });
});

describe("toStyle: bars", () => {
  it("maps min width, auto left margin, -1px top margin and justify around", () => {
    expect(
      toStyle({ box: { minW: 11, mlAuto: true, mtNegPx: true, justify: "around", px: 3, py: 2 }, focusRing: false }, rest).container,
    ).toMatchObject({ minWidth: 44, marginLeft: "auto", marginTop: -1, justifyContent: "space-around" });
  });

  it("draws the left, right and bottom sides for notTop, and a transparent border", () => {
    expect(
      toStyle({ box: { borderSide: "notTop", border: { width: 1, color: "rule" } }, focusRing: false }, rest).container,
    ).toMatchObject({ borderLeftWidth: 1, borderRightWidth: 1, borderBottomWidth: 1, borderColor: color.rule });
    expect(
      toStyle({ box: { borderSide: "top", border: { width: 1, color: "transparent" } }, focusRing: false }, rest).container,
    ).toMatchObject({ borderTopWidth: 1, borderColor: "transparent" });
  });

  it("rounds only the top or bottom corners of a soft radius", () => {
    expect(toStyle({ box: { radius: "soft", radiusSide: "top" }, focusRing: false }, rest).container).toEqual({
      borderTopLeftRadius: radius.soft,
      borderTopRightRadius: radius.soft,
    });
    expect(toStyle({ box: { radius: "soft", radiusSide: "bottom" }, focusRing: false }, rest).container).toEqual({
      borderBottomLeftRadius: radius.soft,
      borderBottomRightRadius: radius.soft,
    });
  });

  it("applies a current fg and border only when current, and the hover fg while pressed", () => {
    const slot: SlotRecipe = {
      box: { borderSide: "top", border: { width: 1, color: "transparent" }, fg: "mutedText" },
      hover: { fg: "ink" },
      current: { fg: "ink", border: { width: 1, color: "ink" } },
      focusRing: false,
    };
    expect(toStyle(slot, rest).container.borderColor).toBe("transparent");
    expect(toStyle(slot, { ...rest, current: true }).container.borderColor).toBe(color.ink);
    expect(toStyle(slot, rest).label.color).toBe(color.mutedText);
    expect(toStyle(slot, pressed).label.color).toBe(color.ink);
  });
});

describe("toStyle: field states", () => {
  const slot: SlotRecipe = {
    box: { bg: "paper" },
    on: { checked: { bg: "ink" }, disabled: { opacity: 50 }, focused: { border: { width: 2, color: "blue" } }, invalid: { border: { width: 2, color: "red" }, fg: "red" } },
    focusRing: false,
  };

  it("applies a state style only while that state is on", () => {
    expect(toStyle(slot, rest).container.backgroundColor).toBe(color.paper);
    expect(toStyle(slot, { ...rest, checked: true }).container.backgroundColor).toBe(color.ink);
  });

  it("maps opacity percentages to fractions", () => {
    expect(toStyle(slot, { ...rest, disabled: true }).container.opacity).toBe(0.5);
  });

  it("applies focused only with focused", () => {
    expect(toStyle(slot, rest).container.borderColor).toBeUndefined();
    expect(toStyle(slot, { ...rest, focused: true }).container.borderColor).toBe(color.blue);
  });

  it("lets a later state win: checked < focused < invalid < disabled", () => {
    const s: SlotRecipe = {
      box: {},
      on: { checked: { bg: "ink" }, focused: { bg: "blue" }, invalid: { bg: "red" }, disabled: { bg: "muted" } },
      focusRing: false,
    };
    expect(toStyle(s, { ...rest, checked: true, focused: true }).container.backgroundColor).toBe(color.blue);
    expect(toStyle(s, { ...rest, checked: true, focused: true, invalid: true }).container.backgroundColor).toBe(color.red);
    expect(toStyle(s, { ...rest, invalid: true, disabled: true }).container.backgroundColor).toBe(color.muted);
  });

  it("maps translateX and state text colour", () => {
    const s: SlotRecipe = { box: {}, on: { checked: { translateX: 24 } }, focusRing: false };
    expect(toStyle(s, { ...rest, checked: true }).container.transform).toEqual([{ translateX: 24 }]);
    expect(toStyle(slot, { ...rest, invalid: true }).label.color).toBe(color.red);
  });

  it("maps base opacity and translateX in the box", () => {
    const s: SlotRecipe = { box: { opacity: 60, translateX: 4 }, focusRing: false };
    expect(toStyle(s, rest).container).toMatchObject({ opacity: 0.6, transform: [{ translateX: 4 }] });
  });
});

describe("toStyle: margins and un-uppercase", () => {
  it("maps ml and mt to margins", () => {
    const { container } = toStyle({ box: { ml: 1, mt: 1.5 }, focusRing: false }, { pressed: false, reducedMotion: false });
    expect(container).toMatchObject({ marginLeft: 4, marginTop: 6 });
  });

  it("resets text transform with uppercase false and sets it with true", () => {
    const rest = { pressed: false, reducedMotion: false };
    expect(toStyle({ box: { uppercase: false }, focusRing: false }, rest).label.textTransform).toBe("none");
    expect(toStyle({ box: { uppercase: true }, focusRing: false }, rest).label.textTransform).toBe("uppercase");
  });
});

describe("toStyle: medium radius", () => {
  it("maps radius md to 6px", () => {
    expect(toStyle({ box: { radius: "md" }, focusRing: false }, { pressed: false, reducedMotion: false }).container.borderRadius).toBe(6);
  });
});

describe("toStyle: horizontal state", () => {
  const options: SlotRecipe = { box: { layout: "column", gap: 3 }, on: { horizontal: { layout: "row", wrap: true, gapX: 6 } }, onFrom: "group", focusRing: false };
  const rest = { pressed: false, reducedMotion: false };

  it("stays a column until horizontal is on", () => {
    expect(toStyle(options, rest).container).toMatchObject({ flexDirection: "column", gap: 12 });
    expect(toStyle(options, rest).container.flexWrap).toBeUndefined();
  });

  it("becomes a wrapping row with a wider column gap when horizontal", () => {
    expect(toStyle(options, { ...rest, horizontal: true }).container).toMatchObject({ flexDirection: "row", flexWrap: "wrap", gap: 12, columnGap: 24 });
  });
});

describe("toStyle: overlay and table vocabulary", () => {
  it("applies alpha to the background", () => {
    const { container } = toStyle({ box: { bg: "ink", alpha: 60 }, focusRing: false }, rest);
    const hex = color.ink.replace("#", "");
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    expect(container.backgroundColor).toBe(`rgba(${r},${g},${b},0.6)`);
  });
  it("maps maxW to pixels", () => {
    expect(toStyle({ box: { maxW: "sm" }, focusRing: false }, rest).container.maxWidth).toBe(384);
    expect(toStyle({ box: { maxW: "lg" }, focusRing: false }, rest).container.maxWidth).toBe(512);
    expect(toStyle({ box: { maxW: "2xl" }, focusRing: false }, rest).container.maxWidth).toBe(672);
  });
  it("maps wrap, textAlign and tabular", () => {
    const { container, label } = toStyle({ box: { wrap: true, textAlign: "end", tabular: true }, focusRing: false }, rest);
    expect(container.flexWrap).toBe("wrap");
    expect(label.textAlign).toBe("right");
    expect(label.fontVariant).toEqual(["tabular-nums"]);
  });
  it("applies positional states only when the flag is on", () => {
    const slot: SlotRecipe = { box: {}, at: { odd: { bg: "paper", alpha: 50 } }, focusRing: false };
    expect(toStyle(slot, rest).container.backgroundColor).toBeUndefined();
    expect(toStyle(slot, { ...rest, odd: true }).container.backgroundColor).toMatch(/^rgba\(.*,0\.5\)$/);
    const last: SlotRecipe = { box: { border: { width: 2, color: "ink" }, borderSide: "bottom" }, at: { last: { border: { width: 0 } } }, focusRing: false };
    expect(toStyle(last, rest).container.borderBottomWidth).toBe(2);
    expect(toStyle(last, { ...rest, last: true }).container.borderBottomWidth).toBe(0);
  });
  it("uses a doubled lift offset for the large hard shadow", () => {
    const { shadow } = toStyle({ box: {}, shadow: "hardLg", focusRing: false }, rest);
    expect(shadow).toMatchObject({ left: 8, top: 8 });
  });
  it("draws a ring as an outline, a mixed placeholder colour and a leading rule that keeps its width", () => {
    const ring: SlotRecipe = { box: {}, on: { invalid: { ring: { width: 2, color: "red" } } }, focusRing: false };
    expect(toStyle(ring, { ...rest, invalid: true }).container).toMatchObject({ outlineWidth: 2, outlineColor: color.red });
    expect(toStyle(ring, rest).container.outlineWidth).toBeUndefined();
    const mix: SlotRecipe = { box: {}, on: { placeholder: { fg: "charcoal", fgMix: "softPlaceholder" } }, focusRing: false };
    expect(toStyle(mix, { ...rest, placeholder: true }).label.color).toBe(mixHex(color.charcoal, color.sand, 0.85));
    const rule: SlotRecipe = { box: {}, on: { invalid: { ruleLeft: "accent" } }, focusRing: false };
    expect(toStyle(rule, rest).container).toMatchObject({ borderLeftWidth: 1, borderLeftColor: "transparent" });
    expect(toStyle(rule, { ...rest, invalid: true }).container).toMatchObject({ borderLeftWidth: 1, borderLeftColor: color[accent.ref] });
    const top: SlotRecipe = { box: { ruleTop: { width: 2, color: "ink" } }, focusRing: false };
    expect(toStyle(top, rest).container).toMatchObject({ borderTopWidth: 2, borderTopColor: color.ink });
  });
});

it("maps inline-end padding to paddingEnd", () => {
  expect(toStyle({ box: { pe: 5 }, focusRing: false }, { pressed: false, reducedMotion: false }).container.paddingEnd).toBe(20);
});

it("maps a negative inline-end offset to end, in pixels", () => {
  const { container } = toStyle({ box: { position: { absolute: { top: -8, end: -8 } } }, focusRing: false }, { pressed: false, reducedMotion: false });
  expect(container).toEqual({ position: "absolute", top: -32, end: -32 });
});
