import type { ToastNativeExtras } from "../../_base/Toast/ToastBase";
import { playfulToastTone, toastPlayfulRecipe } from "@bauhaus/core";
import type { ToastRegionOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ToastBase } from "../../_base/Toast/ToastBase";

export type ToastRegionPlayfulProps = ToastRegionOwnProps & NativeViewExtras & ToastNativeExtras;

/** Playful toast region: a solid colour fill (`tone`, a `FillColor`; default blue, also for tones it does not know) with a hard shadow. Mount it at the app root. */
export function ToastRegionPlayful(props: ToastRegionPlayfulProps) {
  return <ToastBase {...props} look="playful" recipeFor={(content) => toastPlayfulRecipe({ tone: playfulToastTone(content.tone) })} />;
}
