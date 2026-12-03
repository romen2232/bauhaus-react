import { bottomNavPlayfulRecipe } from "@bauhaus/core";
import type { BottomNavOwnProps } from "@bauhaus/core";
import { BottomNavBase } from "../../_base/BottomNav/BottomNavBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type BottomNavPlayfulProps = BottomNavOwnProps & NativeViewExtras;

/** Playful bottom navigation: link items, the current one marked selected. */
export function BottomNavPlayful(props: BottomNavPlayfulProps) {
  return <BottomNavBase {...props} recipe={bottomNavPlayfulRecipe()} />;
}
