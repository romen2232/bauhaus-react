import { bottomNavSoftRecipe } from "@bauhaus/core";
import type { BottomNavOwnProps } from "@bauhaus/core";
import { BottomNavBase } from "../../_base/BottomNav/BottomNavBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type BottomNavSoftProps = BottomNavOwnProps & NativeViewExtras;

/** Soft bottom navigation: link items, the current one marked selected. */
export function BottomNavSoft(props: BottomNavSoftProps) {
  return <BottomNavBase {...props} recipe={bottomNavSoftRecipe()} />;
}
