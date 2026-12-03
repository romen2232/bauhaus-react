import { useOverlayTriggerState } from "react-stately/useOverlayTriggerState";
import type { OverlayStateProps } from "./types.ts";

/** Open/close state for an overlay, controlled or not. Wraps `useOverlayTriggerState`. */
export function useOverlay(p: OverlayStateProps) {
  const state = useOverlayTriggerState({ isOpen: p.isOpen, defaultOpen: p.defaultOpen, onOpenChange: p.onOpenChange });
  return { isOpen: state.isOpen, open: state.open, close: state.close, toggle: state.toggle };
}
