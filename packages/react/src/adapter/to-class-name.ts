import type { SlotRecipe } from "@bauhaus/core";
import { cn } from "../lib/cn.js";
import { SOFT_HOVER_CLASSES } from "../lib/palette.js";
import { FOCUS_RING, HOVER_LIFT, PRESS, SWISS_MOTION } from "../lib/styles.js";
import {
  BG,
  BG_TRANSPARENT,
  BORDER_COLOR,
  BORDER_WIDTH,
  DIM,
  FONT,
  GAP,
  HEIGHT,
  HOVER_BG,
  HOVER_TEXT,
  INLINE_CENTER,
  PADDING_X,
  RADIUS,
  TEXT_COLOR,
  TEXT_SIZE,
  TRACKING,
  WEIGHT,
} from "./class-map.js";

const hoverClasses = (hover: NonNullable<SlotRecipe["hover"]>) =>
  "darken" in hover
    ? SOFT_HOVER_CLASSES[hover.darken]
    : cn(hover.bg && HOVER_BG[hover.bg], hover.fg && HOVER_TEXT[hover.fg]);

/** Turns a look recipe into the literal Tailwind classes of 0.7. */
export function toClassName(slot: SlotRecipe): string {
  const { box } = slot;
  return cn(
    box.layout === "inlineCenter" && INLINE_CENTER,
    box.gap !== undefined && GAP[box.gap],
    box.h !== undefined && HEIGHT[box.h],
    box.px !== undefined && PADDING_X[box.px],
    box.bg && (box.bg === "transparent" ? BG_TRANSPARENT : BG[box.bg]),
    box.fg && TEXT_COLOR[box.fg],
    box.border && cn(BORDER_WIDTH[box.border.width], BORDER_COLOR[box.border.color]),
    box.radius && RADIUS[box.radius],
    box.font && FONT[box.font],
    box.weight && WEIGHT[box.weight],
    box.text && TEXT_SIZE[box.text],
    box.uppercase && "uppercase",
    box.tracking && TRACKING[box.tracking],
    slot.hover && hoverClasses(slot.hover),
    slot.lift && cn(HOVER_LIFT, PRESS),
    slot.motion === "colors" && SWISS_MOTION,
    slot.dim && DIM,
    slot.focusRing && FOCUS_RING,
  );
}
