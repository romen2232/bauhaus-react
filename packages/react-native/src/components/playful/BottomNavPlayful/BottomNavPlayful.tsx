import { bottomNavPlayfulRecipe } from "@bauhaus/core";
import { BottomNavBase } from "../../_base/BottomNav/BottomNavBase";
import type { NativeBottomNavProps } from "../../_base/BottomNav/BottomNavBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type BottomNavPlayfulProps = NativeBottomNavProps & NativeViewExtras;

/** Playful bottom navigation: link items, the current one marked selected. */
export function BottomNavPlayful(props: BottomNavPlayfulProps) {
  return <BottomNavBase {...props} recipe={bottomNavPlayfulRecipe()} />;
}
