import { menuOverlaySwissRecipe } from "@bauhaus/core";
import type { MenuOverlayOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { MenuOverlayBase } from "../../_base/MenuOverlay/MenuOverlayBase";

export type MenuOverlaySwissProps = MenuOverlayOwnProps & NativeViewExtras & NativeRefExtras;

/** Swiss full-screen menu. */
export function MenuOverlaySwiss(props: MenuOverlaySwissProps) {
  return <MenuOverlayBase {...props} look="swiss" recipe={menuOverlaySwissRecipe()} />;
}
