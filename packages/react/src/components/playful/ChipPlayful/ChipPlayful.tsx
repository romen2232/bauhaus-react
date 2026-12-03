import { chipPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ChipBase, type ChipBaseProps } from "../../_base/Chip/ChipBase.js";

export type ChipPlayfulProps = Omit<ChipBaseProps, "classes">;

/** Ink metadata pill (Mobile "Double Room", "1 Day"). */
export function ChipPlayful(props: ChipPlayfulProps) {
  const { root, icon } = chipPlayfulRecipe();
  return <ChipBase {...props} classes={{ root: toClassName(root), icon: toClassName(icon) }} />;
}
