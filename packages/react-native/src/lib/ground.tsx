import { color } from "@bauhaus/tokens";
import { createContext, useContext, type ReactNode } from "react";
import type { TextStyle } from "react-native";

const GroundContext = createContext<TextStyle["color"]>(color.ink);

/**
 * The text colour of the surface a subtree sits on. RN text does not inherit colour across Views, so every
 * container that paints a ground provides its foreground here. A ground without one keeps the outer colour.
 */
export function Ground({ color: own, children }: { color: TextStyle["color"]; children: ReactNode }) {
  const outer = useContext(GroundContext);
  return <GroundContext.Provider value={own ?? outer}>{children}</GroundContext.Provider>;
}

/** What web gets from CSS inheritance. Put it first in a style array so a recipe colour still wins. */
export function useGroundText(): TextStyle {
  return { color: useContext(GroundContext) };
}
