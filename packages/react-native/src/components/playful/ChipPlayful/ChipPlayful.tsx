import { chipPlayfulRecipe } from "@bauhaus/core";
import type { ChipOwnProps } from "@bauhaus/core";
import { ChipBase } from "../../_base/Chip/ChipBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type ChipPlayfulProps = ChipOwnProps & NativeViewExtras;

/** Ink metadata pill (Mobile "Double Room", "1 Day"). */
export function ChipPlayful(props: ChipPlayfulProps) {
  return <ChipBase {...props} recipe={chipPlayfulRecipe()} />;
}
