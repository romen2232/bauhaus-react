import type { ViewStyle } from "react-native";

/** A measured rectangle in window coordinates (what `measureInWindow` reports). */
export type Anchor = { x: number; y: number; width: number; height: number };

/**
 * Places a list under its anchor. It flips above the anchor when the room below is smaller than the list
 * and the room above is larger. Until the anchor is measured it sits at the window's top left.
 */
export function placePopover(o: { anchor: Anchor | null; windowHeight: number; listHeight: number; gap: number }): ViewStyle {
  const { anchor, windowHeight, listHeight, gap } = o;
  if (!anchor) return { position: "absolute", left: 0, top: 0 };
  const below = windowHeight - (anchor.y + anchor.height) - gap;
  const above = anchor.y - gap;
  const flip = below < listHeight && above > below;
  return flip
    ? { position: "absolute", left: anchor.x, bottom: windowHeight - anchor.y + gap, minWidth: anchor.width }
    : { position: "absolute", left: anchor.x, top: anchor.y + anchor.height + gap, minWidth: anchor.width };
}
