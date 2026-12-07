import { menuOverlaySoftRecipe } from "@bauhaus/core";
import type { MenuOverlayOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { MenuOverlayBase } from "../../_base/MenuOverlay/MenuOverlayBase";

export type MenuOverlaySoftProps = MenuOverlayOwnProps & NativeViewExtras & NativeRefExtras;

/** Soft full-screen menu. */
export function MenuOverlaySoft(props: MenuOverlaySoftProps) {
  return <MenuOverlayBase {...props} look="soft" recipe={menuOverlaySoftRecipe()} />;
}
