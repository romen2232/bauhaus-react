import { toastSwissRecipe } from "@bauhaus/core";
import type { ToastRegionOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ToastBase } from "../../_base/Toast/ToastBase";

export type ToastRegionSwissProps = ToastRegionOwnProps & NativeViewExtras & { insets?: { top?: number; bottom?: number }; ref?: ViewRef };

/** Swiss toast region: paper-white with a 2px ink top rule; the action is underlined text. Mount it at the app root. */
export function ToastRegionSwiss(props: ToastRegionSwissProps) {
  return <ToastBase {...props} look="swiss" recipeFor={() => toastSwissRecipe()} />;
}
