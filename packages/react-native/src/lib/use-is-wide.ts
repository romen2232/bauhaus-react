import { breakpoint } from "@bauhaus/tokens";
import { useWindowDimensions } from "react-native";

/** True at the `md:` width. Native has no media queries, only the window width. */
export function useIsWide(): boolean {
  return useWindowDimensions().width >= breakpoint.md;
}
