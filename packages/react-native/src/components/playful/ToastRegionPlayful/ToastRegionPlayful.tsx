import { toastPlayfulRecipe } from "@bauhaus/core";
import type { ToastRegionOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ToastBase } from "../../_base/Toast/ToastBase";

export type ToastRegionPlayfulProps = ToastRegionOwnProps & NativeViewExtras & { insets?: { top?: number; bottom?: number }; ref?: ViewRef };

/** Playful toast region: a solid colour fill (`color`, default blue) with a hard shadow. Mount it at the app root. */
export function ToastRegionPlayful(props: ToastRegionPlayfulProps) {
  return <ToastBase {...props} look="playful" recipeFor={(content) => toastPlayfulRecipe({ color: content.color ?? "blue" })} />;
}
