import { chipSwissRecipe } from "@bauhaus/core";
import type { ChipOwnProps } from "@bauhaus/core";
import { ChipBase } from "../../_base/Chip/ChipBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type ChipSwissProps = ChipOwnProps & NativeViewExtras;

/** Swiss sharp, non-interactive metadata chip. */
export function ChipSwiss(props: ChipSwissProps) {
  return <ChipBase {...props} recipe={chipSwissRecipe()} />;
}
