import { useCallback, useState } from "react";
import type { LayoutChangeEvent } from "react-native";

/**
 * The width a chart draws at. Starts at `fallback`, ignores non-finite and non-positive reports,
 * rounds, and follows later layouts: the native counterpart of the web `useMeasuredWidth`.
 */
export function useLayoutWidth(fallback = 320): { width: number; onLayout: (e: LayoutChangeEvent) => void } {
  const [width, setWidth] = useState(fallback);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (Number.isFinite(w) && w > 0) setWidth(Math.round(w));
  }, []);
  return { width, onLayout };
}
