import { bottomNavSoftRecipe } from "@bauhaus/core";
import { BottomNavBase } from "../../_base/BottomNav/BottomNavBase";
import type { NativeBottomNavProps } from "../../_base/BottomNav/BottomNavBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type BottomNavSoftProps = NativeBottomNavProps & NativeViewExtras;

/** Soft bottom navigation: link items, the current one marked selected. */
export function BottomNavSoft(props: BottomNavSoftProps) {
  return <BottomNavBase {...props} recipe={bottomNavSoftRecipe()} />;
}
