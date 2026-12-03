import { chipSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ChipBase, type ChipBaseProps } from "../../_base/Chip/ChipBase.js";

export type ChipSwissProps = Omit<ChipBaseProps, "classes">;

/** Swiss sharp, non-interactive metadata chip. */
export function ChipSwiss(props: ChipSwissProps) {
  const { root, icon } = chipSwissRecipe();
  return <ChipBase {...props} classes={{ root: toClassName(root), icon: toClassName(icon) }} />;
}
