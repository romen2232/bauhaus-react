import { bottomNavSwissRecipe } from "@bauhaus/core";
import type { BottomNavOwnProps } from "@bauhaus/core";
import { BottomNavBase } from "../../_base/BottomNav/BottomNavBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type BottomNavSwissProps = BottomNavOwnProps & NativeViewExtras;

/** Swiss bottom navigation: link items, the current one marked selected. */
export function BottomNavSwiss(props: BottomNavSwissProps) {
  return <BottomNavBase {...props} recipe={bottomNavSwissRecipe()} />;
}
