import { switchSoftRecipe, SWITCH_DEFAULTS } from "@bauhaus/core";
import type { SwitchOwnProps } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SwitchBase } from "../../_base/Switch/SwitchBase";

export type SwitchSoftProps = SwitchOwnProps & NativeViewExtras & {
  /** On fill. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft switch. */
export function SwitchSoft({ tone = SWITCH_DEFAULTS.soft.tone, ...props }: SwitchSoftProps) {
  return <SwitchBase {...props} recipe={switchSoftRecipe({ tone })} />;
}
