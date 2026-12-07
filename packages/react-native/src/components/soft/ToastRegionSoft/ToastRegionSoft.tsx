import { softToastTone, toastSoftRecipe } from "@bauhaus/core";
import type { ToastRegionOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ToastBase } from "../../_base/Toast/ToastBase";

export type ToastRegionSoftProps = ToastRegionOwnProps & NativeViewExtras & { insets?: { top?: number; bottom?: number }; ref?: ViewRef };

/** Soft toast region: a charcoal pill with paper text and a tone dot. Mount it at the app root. */
export function ToastRegionSoft(props: ToastRegionSoftProps) {
  return <ToastBase {...props} look="soft" recipeFor={(content) => toastSoftRecipe({ tone: softToastTone(content.tone) })} />;
}
