import { menuOverlaySwissRecipe } from "@bauhaus/core";
import type { MenuOverlayOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { MenuOverlayBase } from "../../_base/MenuOverlay/MenuOverlayBase";

export type MenuOverlaySwissProps = MenuOverlayOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Swiss full-screen menu. */
export function MenuOverlaySwiss(props: MenuOverlaySwissProps) {
  return <MenuOverlayBase {...props} look="swiss" recipe={menuOverlaySwissRecipe()} />;
}
