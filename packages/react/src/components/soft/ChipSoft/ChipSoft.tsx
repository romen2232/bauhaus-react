import { chipSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { ChipBase, type ChipBaseProps } from "../../_base/Chip/ChipBase.js";

export type ChipSoftProps = Omit<ChipBaseProps, "classes">;

/** Soft ink metadata pill (Mobile "Double Room", "1 Day"). */
export function ChipSoft(props: ChipSoftProps) {
  const { root, icon } = chipSoftRecipe();
  return <ChipBase {...props} classes={{ root: toClassName(root), icon: toClassName(icon) }} />;
}
