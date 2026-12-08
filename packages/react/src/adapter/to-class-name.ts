import type { FieldState, PositionState, PositionStyle, SlotRecipe, StateStyle, Underline } from "@bauhaus/core";
import { cn } from "../lib/cn.js";
import { SOFT_HOVER_CLASSES } from "../lib/palette.js";
import { FOCUS_RING, HOVER_LIFT, PRESS, SWISS_MOTION } from "../lib/styles.js";
import {
  ABSOLUTE,
  ABSOLUTE_BOTTOM,
  ABSOLUTE_END,
  ABSOLUTE_LEFT,
  ABSOLUTE_RIGHT,
  ABSOLUTE_TOP,
  ABSOLUTE_Y_0,
  ALIGN,
  BG,
  BASE_OPACITY,
  BG_TRANSPARENT,
  GROUP_ON_BG,
  GROUP_ON_BORDER,
  GROUP_ON_FG,
  GROUP_ON_RING,
  ON_FG_MIX,
  ON_RING,
  RULE_TOP,
  GROUP_ON_GAP_X,
  GROUP_ON_ROW,
  GROUP_ON_WRAP,
  GROUP_ON_OPACITY,
  ON_BG,
  ON_BORDER,
  ON_FG,
  ON_OPACITY,
  ON_TRANSLATE_X,
  BORDER_COLOR,
  BORDER_SIDE_WIDTH,
  BORDER_TRANSPARENT,
  CURRENT_BORDER,
  CURRENT_TEXT,
  ML_AUTO,
  MIN_WIDTH,
  MT_NEG_PX,
  RADIUS_SOFT_SIDE,
  BORDER_WIDTH,
  CURRENT_BG,
  DECORATION_ALPHA,
  DECORATION_THICKNESS,
  HOVER_DECORATION_COLOR,
  HOVER_DECORATION_THICKNESS,
  DIM,
  FONT,
  GAP,
  GAP_EM,
  GROUP,
  GROUP_HOVER_TEXT,
  GROUP_HOVER_UNDERLINE,
  GRAYSCALE,
  JUSTIFY,
  LEADING,
  LIFT_LARGE,
  MIN_HEIGHT,
  MT_AUTO,
  MARGIN_LEFT,
  MARGIN_TOP,
  NORMAL_CASE,
  WIDTH_FULL,
  HEIGHT,
  HOVER_BG,
  HOVER_TEXT,
  HOVER_UNDERLINE,
  INLINE_CENTER,
  LAYOUT,
  NO_UNDERLINE,
  PADDING_X,
  PADDING_Y,
  SHRINK0,
  SIZE,
  RADIUS,
  TEXT_COLOR,
  TEXT_SIZE,
  TRACKING,
  TRANSFORM_MOTION,
  UNDERLINE,
  UNDERLINE_OFFSET,
  WEIGHT,
  WIDTH,
  GROW,
  HOVER_BORDER,
  OVERFLOW_HIDDEN,
  PADDING,
  PADDING_BOTTOM,
  PADDING_LEFT,
  PADDING_RIGHT,
  PADDING_END,
  PADDING_TOP,
  RELATIVE,
  SELF,
  SHADOW_HARD,
  SHADOW_HARD_LIFT,
  AT_BG,
  CURRENT_UNDERLINE,
  AT_NO_BORDER_BOTTOM,
  BG_ALPHA,
  MARGIN_START,
  MAX_W,
  SHADOW_HARD_LG,
  TABULAR,
  TEXT_ALIGN,
  WRAP,
  WRAP_ANYWHERE,
} from "./class-map.js";

const underlineClasses = (u: Underline) =>
  cn(
    u.thickness && DECORATION_THICKNESS[u.thickness],
    UNDERLINE_OFFSET[u.offset],
    u.color && u.alpha !== undefined && DECORATION_ALPHA[u.color]?.[u.alpha],
  );

const absoluteClasses = (p: { top?: number; right?: number; bottom?: number; left?: number; end?: number }) =>
  cn(
    ABSOLUTE,
    p.top === 0 && p.bottom === 0 ? ABSOLUTE_Y_0 : cn(p.top !== undefined && ABSOLUTE_TOP[p.top], p.bottom !== undefined && ABSOLUTE_BOTTOM[p.bottom]),
    p.left !== undefined && ABSOLUTE_LEFT[p.left],
    p.right !== undefined && ABSOLUTE_RIGHT[p.right],
    p.end !== undefined && ABSOLUTE_END[p.end],
  );

const hoverClasses = (hover: NonNullable<SlotRecipe["hover"]>, fromGroup: boolean) =>
  "darken" in hover
    ? SOFT_HOVER_CLASSES[hover.darken]
    : cn(
        hover.underline && cn(fromGroup ? GROUP_HOVER_UNDERLINE : HOVER_UNDERLINE, underlineClasses(hover.underline)),
        hover.decoration?.thickness && HOVER_DECORATION_THICKNESS[hover.decoration.thickness],
        hover.decoration?.color && HOVER_DECORATION_COLOR[hover.decoration.color],
        hover.border && HOVER_BORDER[hover.border],
        hover.bg && !fromGroup && HOVER_BG[hover.bg],
        hover.fg && (fromGroup ? GROUP_HOVER_TEXT[hover.fg] : HOVER_TEXT[hover.fg]),
      );

const borderClasses = (box: SlotRecipe["box"]) =>
  box.border &&
  cn(
    box.borderSide ? BORDER_SIDE_WIDTH[box.borderSide]?.[box.border.width] : BORDER_WIDTH[box.border.width],
    box.border.color === "transparent" ? BORDER_TRANSPARENT : BORDER_COLOR[box.border.color],
  );

const FIELD_STATES: FieldState[] = ["horizontal", "placeholder", "open", "selected", "checked", "focused", "invalid", "disabled"];

const stateClasses = (state: FieldState, s: StateStyle, group: boolean) => {
  const bg = group ? GROUP_ON_BG : ON_BG;
  const fg = group ? GROUP_ON_FG : ON_FG;
  const border = group ? GROUP_ON_BORDER : ON_BORDER;
  const opacity = group ? GROUP_ON_OPACITY : ON_OPACITY;
  return cn(
    s.bg && s.bg !== "transparent" && bg[state]?.[s.bg],
    s.fg && !s.fgMix && fg[state]?.[s.fg],
    s.fgMix && ON_FG_MIX[state]?.[s.fgMix],
    s.ring && (group ? GROUP_ON_RING : ON_RING)[state]?.[s.ring.color],
    s.border && s.border.color !== "transparent" && border[state]?.[s.border.color],
    s.opacity !== undefined && opacity[state]?.[s.opacity],
    !group && s.translateX !== undefined && ON_TRANSLATE_X[state]?.[s.translateX],
    group && s.layout === "row" && GROUP_ON_ROW[state],
    group && s.wrap && GROUP_ON_WRAP[state],
    group && s.gapX !== undefined && GROUP_ON_GAP_X[state]?.[s.gapX],
  );
};

const positionClasses = (pos: PositionState, s: PositionStyle | undefined) =>
  s &&
  cn(
    s.bg && s.alpha !== undefined && AT_BG[pos][s.bg]?.[s.alpha],
    s.border?.width === 0 && AT_NO_BORDER_BOTTOM[pos],
  );

/** Turns a look recipe into the literal Tailwind classes of 0.7. */
export function toClassName(slot: SlotRecipe): string {
  const { box } = slot;
  return cn(
    slot.group && GROUP,
    box.layout === "inlineCenter" ? INLINE_CENTER : box.layout && LAYOUT[box.layout],
    box.align && ALIGN[box.align],
    box.justify && JUSTIFY[box.justify],
    box.self && SELF[box.self],
    box.grow && GROW,
    box.overflowHidden && OVERFLOW_HIDDEN,
    box.position === "relative" && RELATIVE,
    box.position && box.position !== "relative" && absoluteClasses(box.position.absolute),
    box.shrink0 && SHRINK0,
    box.w === "full" && WIDTH_FULL,
    box.w !== undefined && box.w !== "full" && WIDTH[box.w],
    box.size !== undefined && SIZE[box.size],
    box.minH !== undefined && MIN_HEIGHT[box.minH],
    box.minW !== undefined && MIN_WIDTH[box.minW],
    box.ml !== undefined && MARGIN_LEFT[box.ml],
    box.mt !== undefined && MARGIN_TOP[box.mt],
    box.ms !== undefined && MARGIN_START[box.ms],
    box.mtAuto && MT_AUTO,
    box.mlAuto && ML_AUTO,
    box.mtNegPx && MT_NEG_PX,
    box.grayscale && GRAYSCALE,
    box.maxW && MAX_W[box.maxW],
    box.wrap && WRAP,
    box.wrapAnywhere && WRAP_ANYWHERE,
    box.textAlign && TEXT_ALIGN[box.textAlign],
    box.tabular && TABULAR,
    box.gap !== undefined && GAP[box.gap],
    box.gapEm !== undefined && GAP_EM[box.gapEm],
    box.h !== undefined && HEIGHT[box.h],
    box.px !== undefined && PADDING_X[box.px],
    box.py !== undefined && PADDING_Y[box.py],
    box.p !== undefined && PADDING[box.p],
    box.pt !== undefined && PADDING_TOP[box.pt],
    box.pb !== undefined && PADDING_BOTTOM[box.pb],
    box.pl !== undefined && PADDING_LEFT[box.pl],
    box.pr !== undefined && PADDING_RIGHT[box.pr],
    box.pe !== undefined && PADDING_END[box.pe],
    box.bg && (box.bg === "transparent" ? BG_TRANSPARENT : box.alpha !== undefined ? BG_ALPHA[box.bg]?.[box.alpha] : BG[box.bg]),
    box.fg && TEXT_COLOR[box.fg],
    borderClasses(box),
    box.ruleTop && RULE_TOP[box.ruleTop.color],
    box.radius && (box.radius === "soft" && box.radiusSide ? RADIUS_SOFT_SIDE[box.radiusSide] : RADIUS[box.radius]),
    box.font && FONT[box.font],
    box.weight && WEIGHT[box.weight],
    box.text && TEXT_SIZE[box.text],
    box.leading && LEADING[box.leading],
    box.underline && cn(UNDERLINE, underlineClasses(box.underline)),
    box.noUnderline && NO_UNDERLINE,
    box.uppercase === true && "uppercase",
    box.uppercase === false && NORMAL_CASE,
    box.tracking && TRACKING[box.tracking],
    slot.hover && hoverClasses(slot.hover, slot.hoverFrom === "group"),
    slot.current?.bg && CURRENT_BG[slot.current.bg],
    slot.current?.fg && CURRENT_TEXT[slot.current.fg],
    slot.current?.border && CURRENT_BORDER[slot.current.border.color],
    slot.current?.underline && CURRENT_UNDERLINE,
    box.opacity !== undefined && BASE_OPACITY[box.opacity],
    FIELD_STATES.map((st) => (slot.on?.[st] ? stateClasses(st, slot.on[st], slot.onFrom === "group") : null)),
    slot.shadow === "hard" && SHADOW_HARD,
    slot.shadow === "hardLg" && SHADOW_HARD_LG,
    slot.shadow === "hard" && slot.lift ? SHADOW_HARD_LIFT : null,
    slot.shadow ? null : slot.lift === "large" ? LIFT_LARGE : slot.lift === "hover" ? HOVER_LIFT : slot.lift && cn(HOVER_LIFT, PRESS),
    (Object.keys(slot.at ?? {}) as PositionState[]).map((pos) => positionClasses(pos, slot.at?.[pos])),
    slot.motion === "colors" && SWISS_MOTION,
    slot.motion === "transform" && TRANSFORM_MOTION,
    slot.dim && DIM,
    slot.focusRing && FOCUS_RING,
  );
}

/**
 * A slot's `invalid` style as classes that read the nearest `group` ancestor. Controls inside a toggle's
 * label or a select's root do not carry `data-invalid` themselves; their `group` does.
 */
export const groupInvalid = (slot: SlotRecipe): string =>
  slot.on?.invalid ? toClassName({ box: {}, focusRing: false, on: { invalid: slot.on.invalid }, onFrom: "group" }) : "";

/** The slot without its `invalid` style, for skins that apply it through `groupInvalid` instead. */
export const withoutInvalid = (slot: SlotRecipe): SlotRecipe => {
  const { invalid: _invalid, ...on } = slot.on ?? {};
  return { ...slot, on };
};

/**
 * The recipe without its `hover`. Overlay and collection skins on React Aria hooks style hover from the
 * `data-[hovered]` attribute (keyboard-safe `useHover`), so they append that literal instead of `hover:*`.
 */
export const withoutHover = (slot: SlotRecipe): SlotRecipe => ({ ...slot, hover: undefined });
