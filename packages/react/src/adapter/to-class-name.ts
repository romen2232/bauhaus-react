import type { SlotRecipe, Underline } from "@bauhaus/core";
import { cn } from "../lib/cn.js";
import { SOFT_HOVER_CLASSES } from "../lib/palette.js";
import { FOCUS_RING, HOVER_LIFT, PRESS, SWISS_MOTION } from "../lib/styles.js";
import {
  BG,
  BG_TRANSPARENT,
  BORDER_COLOR,
  BORDER_SIDE_WIDTH,
  BORDER_WIDTH,
  CURRENT_BG,
  DECORATION_THICKNESS,
  DIM,
  FONT,
  GAP,
  GAP_EM,
  GROUP,
  GROUP_HOVER_TEXT,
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
} from "./class-map.js";

const underlineClasses = (u: Underline) => cn(u.thickness && DECORATION_THICKNESS[u.thickness], UNDERLINE_OFFSET[u.offset]);

const hoverClasses = (hover: NonNullable<SlotRecipe["hover"]>, fromGroup: boolean) =>
  "darken" in hover
    ? SOFT_HOVER_CLASSES[hover.darken]
    : cn(
        hover.underline && cn(HOVER_UNDERLINE, underlineClasses(hover.underline)),
        hover.bg && !fromGroup && HOVER_BG[hover.bg],
        hover.fg && (fromGroup ? GROUP_HOVER_TEXT[hover.fg] : HOVER_TEXT[hover.fg]),
      );

const borderClasses = (box: SlotRecipe["box"]) =>
  box.border &&
  cn(box.borderSide ? BORDER_SIDE_WIDTH[box.borderSide]?.[box.border.width] : BORDER_WIDTH[box.border.width], BORDER_COLOR[box.border.color]);

/** Turns a look recipe into the literal Tailwind classes of 0.7. */
export function toClassName(slot: SlotRecipe): string {
  const { box } = slot;
  return cn(
    slot.group && GROUP,
    box.layout === "inlineCenter" ? INLINE_CENTER : box.layout && LAYOUT[box.layout],
    box.shrink0 && SHRINK0,
    box.size !== undefined && SIZE[box.size],
    box.gap !== undefined && GAP[box.gap],
    box.gapEm !== undefined && GAP_EM[box.gapEm],
    box.h !== undefined && HEIGHT[box.h],
    box.px !== undefined && PADDING_X[box.px],
    box.py !== undefined && PADDING_Y[box.py],
    box.bg && (box.bg === "transparent" ? BG_TRANSPARENT : BG[box.bg]),
    box.fg && TEXT_COLOR[box.fg],
    borderClasses(box),
    box.radius && RADIUS[box.radius],
    box.font && FONT[box.font],
    box.weight && WEIGHT[box.weight],
    box.text && TEXT_SIZE[box.text],
    box.underline && cn(UNDERLINE, underlineClasses(box.underline)),
    box.noUnderline && NO_UNDERLINE,
    box.uppercase && "uppercase",
    box.tracking && TRACKING[box.tracking],
    slot.hover && hoverClasses(slot.hover, slot.hoverFrom === "group"),
    slot.current?.bg && CURRENT_BG[slot.current.bg],
    slot.lift === "hover" ? HOVER_LIFT : slot.lift && cn(HOVER_LIFT, PRESS),
    slot.motion === "colors" && SWISS_MOTION,
    slot.motion === "transform" && TRANSFORM_MOTION,
    slot.dim && DIM,
    slot.focusRing && FOCUS_RING,
  );
}
