import { chipSoftRecipe } from "@bauhaus/core";
import type { ChipOwnProps } from "@bauhaus/core";
import { ChipBase } from "../../_base/Chip/ChipBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type ChipSoftProps = ChipOwnProps & NativeViewExtras;

/** Soft ink metadata pill. */
export function ChipSoft(props: ChipSoftProps) {
  return <ChipBase {...props} recipe={chipSoftRecipe()} />;
}
