import { menuOverlayPlayfulRecipe } from "@bauhaus/core";
import type { MenuOverlayOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { MenuOverlayBase } from "../../_base/MenuOverlay/MenuOverlayBase";

export type MenuOverlayPlayfulProps = MenuOverlayOwnProps & NativeViewExtras & NativeRefExtras;

/** Playful full-screen menu. */
export function MenuOverlayPlayful(props: MenuOverlayPlayfulProps) {
  return <MenuOverlayBase {...props} look="playful" recipe={menuOverlayPlayfulRecipe()} />;
}
