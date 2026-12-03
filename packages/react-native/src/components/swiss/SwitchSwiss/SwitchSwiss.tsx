import { switchSwissRecipe } from "@bauhaus/core";
import type { SwitchOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SwitchBase } from "../../_base/Switch/SwitchBase";

export type SwitchSwissProps = SwitchOwnProps & NativeViewExtras;

/** Swiss switch. */
export function SwitchSwiss(props: SwitchSwissProps) {
  return <SwitchBase {...props} recipe={switchSwissRecipe()} />;
}
