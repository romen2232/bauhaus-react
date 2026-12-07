import type { ToastNativeExtras } from "../../_base/Toast/ToastBase";
import { softToastTone, toastSoftRecipe } from "@bauhaus/core";
import type { ToastRegionOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ToastBase } from "../../_base/Toast/ToastBase";

export type ToastRegionSoftProps = ToastRegionOwnProps & NativeViewExtras & ToastNativeExtras;

/** Soft toast region: a charcoal pill with paper text and a tone dot. Mount it at the app root. */
export function ToastRegionSoft(props: ToastRegionSoftProps) {
  return <ToastBase {...props} look="soft" recipeFor={(content) => toastSoftRecipe({ tone: softToastTone(content.tone) })} />;
}
