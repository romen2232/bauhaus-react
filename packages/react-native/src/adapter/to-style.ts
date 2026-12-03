import type { SlotRecipe } from "@bauhaus/core";
import { DARKEN, mixHex } from "@bauhaus/core";
import { shadow as shadowToken, space, text, tracking } from "@bauhaus/tokens";
import type { TextStyle, ViewStyle } from "react-native";
import { DIM_OPACITY, LIFT_PX, RADIUS_PX, familyOf, hexOf } from "./style-map";

type Mutable<T> = { -readonly [K in keyof T]: T[K] };

export type PressState = { pressed: boolean; reducedMotion: boolean };

/**
 * Turns a look recipe into React Native styles. Native has no hover: while pressed, the recipe's
 * hover colours and lift apply. `shadow` is an ink view the component renders behind the container.
 */
export function toStyle(
  slot: SlotRecipe,
  state: PressState,
): { container: ViewStyle; label: TextStyle; shadow?: ViewStyle } {
  const { box } = slot;
  const container: Mutable<ViewStyle> = {};
  const label: Mutable<TextStyle> = {};

  if (box.layout === "inlineCenter") Object.assign(container, { flexDirection: "row", alignItems: "center", justifyContent: "center" });
  if (box.gap !== undefined) container.gap = space(box.gap);
  if (box.h !== undefined) container.height = space(box.h);
  if (box.px !== undefined) container.paddingHorizontal = space(box.px);
  if (box.radius) container.borderRadius = RADIUS_PX[box.radius];
  if (box.bg) container.backgroundColor = box.bg === "transparent" ? "transparent" : hexOf(box.bg);
  if (box.border) Object.assign(container, { borderWidth: box.border.width, borderColor: hexOf(box.border.color) });
  if (box.fg) label.color = hexOf(box.fg);

  if (box.font) {
    const family = familyOf(box.font, box.weight);
    if (family) label.fontFamily = family;
  }
  if (box.text) {
    label.fontSize = text[box.text].size;
    label.lineHeight = text[box.text].line;
  }
  if (box.tracking) label.letterSpacing = tracking[box.tracking] * (label.fontSize ?? 14);
  if (box.uppercase) label.textTransform = "uppercase";

  if (state.pressed && slot.hover) {
    if ("darken" in slot.hover) {
      const { base, mixWith } = DARKEN[slot.hover.darken];
      container.backgroundColor = mixHex(base, mixWith, 0.9);
    } else {
      if (slot.hover.bg) container.backgroundColor = hexOf(slot.hover.bg);
      if (slot.hover.fg) label.color = hexOf(slot.hover.fg);
    }
  }

  if (slot.dim) container.opacity = DIM_OPACITY;

  let shadow: ViewStyle | undefined;
  if (state.pressed && slot.lift) {
    const dx = state.reducedMotion ? 0 : -LIFT_PX;
    if (!state.reducedMotion) container.transform = [{ translateX: -LIFT_PX }, { translateY: -LIFT_PX }];
    shadow = {
      position: "absolute",
      left: shadowToken.hard.x + dx,
      top: shadowToken.hard.y + dx,
      width: "100%",
      height: "100%",
      backgroundColor: hexOf(shadowToken.hard.color),
      ...(box.radius ? { borderRadius: RADIUS_PX[box.radius] } : {}),
    };
  }

  return { container, label, ...(shadow ? { shadow } : {}) };
}
