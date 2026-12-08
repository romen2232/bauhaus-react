import type { BoxStyle, FieldState, Recipe, SlotRecipe, StateStyle } from "@bauhaus/core";
import { DARKEN, mixHex } from "@bauhaus/core";
import type { ColorToken } from "@bauhaus/tokens";
import { shadow as shadowToken, space, text, tracking } from "@bauhaus/tokens";
import type { TextStyle, ViewStyle } from "react-native";
import { DIM_OPACITY, LIFT_PX, MAX_W_PX, RADIUS_PX, familyOf, hexOf, withAlpha } from "./style-map";

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export type PressState = { pressed: boolean; reducedMotion: boolean };
/** The field states a slot's `on` map can read. */
export type FieldFlags = Partial<Record<FieldState, boolean>>;

/** Later states win on the same key. */
const FIELD_STATE_ORDER: FieldState[] = ["horizontal", "placeholder", "open", "selected", "checked", "focused", "invalid", "disabled"];

export type SlotState = PressState & FieldFlags & {
  /** The slot's `group` ancestor is pressed. Drives `hoverFrom: "group"`. */
  groupPressed?: boolean;
  /** The item this slot belongs to is the current one. Drives `current`. */
  current?: boolean;
  /** The slot is an odd or last item of its list. Drives `at`. */
  odd?: boolean;
  last?: boolean;
  /** The text colour the slot is drawn in, for a `"current"` decoration colour. */
  textColor?: string;
};

type Styles = { container: ViewStyle; label: TextStyle; shadow?: ViewStyle };

const ALIGN = { start: "flex-start", center: "center", end: "flex-end", baseline: "baseline", stretch: "stretch" } as const;
const JUSTIFY = { start: "flex-start", center: "center", end: "flex-end", between: "space-between", around: "space-around" } as const;
const LEADING = { none: 1, tight: 1.25, normal: 1.5 } as const;
const FONT_FACE = { light: "normal", semibold: "bold", extrabold: "black" } as const;

/**
 * Turns a look recipe into React Native styles. Native has no hover: while pressed, the recipe's
 * hover colours and lift apply. `shadow` is an ink view the component renders behind the container.
 */
export function toStyle(
  slot: SlotRecipe,
  state: SlotState,
): Styles {
  const { box } = slot;
  const container: Mutable<ViewStyle> = {};
  const label: Mutable<TextStyle> = {};

  if (box.layout === "inlineCenter") Object.assign(container, { flexDirection: "row", alignItems: "center", justifyContent: "center" });
  if (box.layout === "row") container.flexDirection = "row";
  if (box.layout === "inlineRow") Object.assign(container, { flexDirection: "row", alignItems: "center" });
  if (box.layout === "column") container.flexDirection = "column";
  if (box.align) container.alignItems = ALIGN[box.align];
  if (box.justify) container.justifyContent = JUSTIFY[box.justify];
  if (box.grow) container.flexGrow = 1;
  if (box.shrink0) container.flexShrink = 0;
  if (box.self === "start") container.alignSelf = "flex-start";
  if (box.self === "center") container.alignSelf = "center";
  if (box.gap !== undefined) container.gap = space(box.gap);
  if (box.h !== undefined) container.height = space(box.h);
  if (box.px !== undefined) container.paddingHorizontal = space(box.px);
  if (box.py !== undefined) container.paddingVertical = space(box.py);
  if (box.p !== undefined) container.padding = space(box.p);
  if (box.pt !== undefined) container.paddingTop = space(box.pt);
  if (box.pb !== undefined) container.paddingBottom = space(box.pb);
  if (box.pl !== undefined) container.paddingLeft = space(box.pl);
  if (box.pr !== undefined) container.paddingRight = space(box.pr);
  if (box.pe !== undefined) container.paddingEnd = space(box.pe);
  if (box.w !== undefined) container.width = box.w === "full" ? "100%" : space(box.w);
  if (box.size !== undefined) Object.assign(container, { width: space(box.size), height: space(box.size) });
  if (box.minH !== undefined) container.minHeight = space(box.minH);
  if (box.minW !== undefined) container.minWidth = space(box.minW);
  if (box.ml !== undefined) container.marginLeft = space(box.ml);
  if (box.mt !== undefined) container.marginTop = space(box.mt);
  if (box.ms !== undefined) container.marginStart = space(box.ms);
  if (box.mtAuto) container.marginTop = "auto";
  if (box.mlAuto) container.marginLeft = "auto";
  if (box.mtNegPx) container.marginTop = -1;
  if (box.opacity !== undefined) container.opacity = box.opacity / 100;
  if (box.translateX !== undefined) container.transform = [{ translateX: box.translateX }];
  if (box.maxW) container.maxWidth = MAX_W_PX[box.maxW];
  if (box.wrap) container.flexWrap = "wrap";
  if (box.textAlign) label.textAlign = box.textAlign === "end" ? "right" : box.textAlign === "start" ? "left" : "center";
  if (box.tabular) label.fontVariant = ["tabular-nums"];
  if (box.grayscale) container.filter = [{ grayscale: 1 }];
  if (box.position === "relative") container.position = "relative";
  else if (box.position) {
    const { top, right, bottom, left, end } = box.position.absolute;
    Object.assign(container, { position: "absolute" });
    if (top !== undefined) container.top = space(top);
    if (right !== undefined) container.right = space(right);
    if (bottom !== undefined) container.bottom = space(bottom);
    if (left !== undefined) container.left = space(left);
    if (end !== undefined) container.end = space(end);
  }
  if (box.overflowHidden) container.overflow = "hidden";
  if (box.radius && box.radius === "soft" && box.radiusSide) {
    const r = RADIUS_PX.soft;
    if (box.radiusSide === "top") Object.assign(container, { borderTopLeftRadius: r, borderTopRightRadius: r });
    else Object.assign(container, { borderBottomLeftRadius: r, borderBottomRightRadius: r });
  } else if (box.radius) container.borderRadius = RADIUS_PX[box.radius];
  if (box.bg) container.backgroundColor = box.bg === "transparent" ? "transparent" : box.alpha !== undefined ? withAlpha(hexOf(box.bg), box.alpha) : hexOf(box.bg);
  if (box.border) applyBorder(container, box.border, box.borderSide);
  if (box.ruleTop) Object.assign(container, { borderTopWidth: box.ruleTop.width, borderTopColor: hexOf(box.ruleTop.color) });
  // A leading-edge rule that appears on a state keeps its width reserved, so the state change shifts nothing.
  if (Object.values(slot.on ?? {}).some((s) => s?.ruleLeft)) Object.assign(container, { borderLeftWidth: 1, borderLeftColor: "transparent" });
  if (box.fg) label.color = hexOf(box.fg);

  if (box.font) {
    const family = familyOf(box.font, box.weight && (FONT_FACE[box.weight as keyof typeof FONT_FACE] ?? box.weight));
    if (family) label.fontFamily = family;
  }
  if (box.text) {
    label.fontSize = text[box.text].size;
    label.lineHeight = text[box.text].line;
  }
  if (box.tracking) label.letterSpacing = tracking[box.tracking] * (label.fontSize ?? 14);
  if (box.leading) label.lineHeight = (label.fontSize ?? text.base.size) * LEADING[box.leading];
  if (box.uppercase !== undefined) label.textTransform = box.uppercase ? "uppercase" : "none";
  // Unset, native draws the decoration in the text colour; only a hex one can be given an alpha here.
  const decorate = (rule: ColorToken | "current", alpha?: number) => {
    const hex = rule !== "current" ? hexOf(rule) : state.textColor?.startsWith("#") ? state.textColor : undefined;
    if (hex) label.textDecorationColor = alpha !== undefined ? withAlpha(hex, alpha) : hex;
  };
  if (box.underline) {
    label.textDecorationLine = "underline";
    const { color: rule, alpha } = box.underline;
    if (rule) decorate(rule, alpha);
  }
  if (box.noUnderline) label.textDecorationLine = "none";

  if (box.gapEm !== undefined) container.gap = (label.fontSize ?? text.base.size) * box.gapEm;

  if (state.current && slot.current) {
    const { bg, fg, border, underline } = slot.current;
    if (underline) label.textDecorationLine = "underline";
    if (bg) container.backgroundColor = hexOf(bg);
    if (fg) label.color = hexOf(fg);
    if (border) applyBorder(container, border, box.borderSide);
  }

  const hovered = slot.hoverFrom === "group" ? state.groupPressed === true : state.pressed;
  if (hovered && slot.hover) {
    if ("darken" in slot.hover) {
      const { base, mixWith } = DARKEN[slot.hover.darken];
      container.backgroundColor = mixHex(base, mixWith, 0.9);
    } else {
      if (slot.hover.border) container.borderColor = hexOf(slot.hover.border);
      if (slot.hover.bg) container.backgroundColor = slot.hover.alpha !== undefined ? withAlpha(hexOf(slot.hover.bg), slot.hover.alpha) : hexOf(slot.hover.bg);
      if (slot.hover.fg) label.color = hexOf(slot.hover.fg);
      if (slot.hover.underline) label.textDecorationLine = "underline";
      if (slot.hover.decoration?.color) decorate(slot.hover.decoration.color);
    }
  }

  for (const st of FIELD_STATE_ORDER) {
    const on = slot.on?.[st];
    if (on && state[st]) applyStateStyle(container, label, on, box.borderSide);
  }

  for (const pos of ["odd", "last"] as const) {
    const at = slot.at?.[pos];
    if (!at || !state[pos]) continue;
    if (at.bg) container.backgroundColor = at.alpha !== undefined ? withAlpha(hexOf(at.bg), at.alpha) : hexOf(at.bg);
    if (at.fg) label.color = hexOf(at.fg);
    if (at.border?.width === 0) container.borderBottomWidth = 0;
  }

  if (slot.dim) container.opacity = DIM_OPACITY;

  let shadow: ViewStyle | undefined;
  const lifted = state.pressed && Boolean(slot.lift);
  const liftPx = slot.lift === "large" ? LIFT_PX * 2 : LIFT_PX;
  if (lifted || slot.shadow) {
    const dx = lifted && !state.reducedMotion ? -liftPx : 0;
    if (lifted && !state.reducedMotion) container.transform = [{ translateX: -liftPx }, { translateY: -liftPx }];
    // A static hard shadow that is lifted grows to the large one, like the web hover.
    const offset = slot.shadow === "hardLg" || (lifted && (slot.shadow === "hard" || slot.lift === "large")) ? shadowToken.hardLg : shadowToken.hard;
    shadow = {
      position: "absolute",
      left: offset.x + dx,
      top: offset.y + dx,
      width: "100%",
      height: "100%",
      backgroundColor: hexOf(shadowToken.hard.color),
      ...(box.radius ? { borderRadius: RADIUS_PX[box.radius] } : {}),
    };
  }

  return { container, label, ...(shadow ? { shadow } : {}) };
}

/** Styles for every slot of a multi-slot recipe, with one shared state. */
export function toStyles<S extends string>(recipe: Recipe<S>, state: SlotState): Record<S, Styles> {
  const out = {} as Record<S, Styles>;
  for (const slot of Object.keys(recipe) as S[]) out[slot] = toStyle(recipe[slot], state);
  return out;
}

function applyBorder(
  container: Mutable<ViewStyle>,
  border: { width: 1 | 2; color: ColorToken | "transparent" },
  side: BoxStyle["borderSide"],
) {
  container.borderColor = border.color === "transparent" ? "transparent" : hexOf(border.color);
  if (side === "top") container.borderTopWidth = border.width;
  else if (side === "bottom") container.borderBottomWidth = border.width;
  else if (side === "left") container.borderLeftWidth = border.width;
  else if (side === "notTop") Object.assign(container, { borderLeftWidth: border.width, borderRightWidth: border.width, borderBottomWidth: border.width });
  else container.borderWidth = border.width;
}

function applyStateStyle(container: Mutable<ViewStyle>, label: Mutable<TextStyle>, on: StateStyle, side: BoxStyle["borderSide"]) {
  if (on.bg) container.backgroundColor = on.bg === "transparent" ? "transparent" : hexOf(on.bg);
  if (on.fg) label.color = hexOf(on.fg);
  if (on.fgMix) label.color = mixHex(hexOf("charcoal"), hexOf("sand"), 0.85);
  if (on.ruleLeft) container.borderLeftColor = hexOf(on.ruleLeft);
  if (on.border) applyBorder(container, on.border, side);
  if (on.opacity !== undefined) container.opacity = on.opacity / 100;
  if (on.translateX !== undefined) container.transform = [{ translateX: on.translateX }];
  if (on.layout === "row") container.flexDirection = "row";
  if (on.wrap) container.flexWrap = "wrap";
  if (on.gapX !== undefined) container.columnGap = space(on.gapX);
  if (on.outline) Object.assign(container, { outlineWidth: on.outline.width, outlineColor: hexOf(on.outline.color) });
  if (on.ring) Object.assign(container, { outlineWidth: on.ring.width, outlineColor: hexOf(on.ring.color) });
}
