import { bottomNavSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { BottomNavBase, type BottomNavBaseProps } from "../../_base/BottomNav/BottomNavBase.js";

export type BottomNavSwissProps = Omit<BottomNavBaseProps, "classes">;

/** Swiss bottom navigation with an ink top rule for the current destination. */
export function BottomNavSwiss(props: BottomNavSwissProps) {
  const r = bottomNavSwissRecipe();
  const classes = {
    root: toClassName(r.root),
    list: toClassName(r.list),
    item: toClassName(r.item),
    link: toClassName(r.link),
    icon: toClassName(r.icon),
    label: toClassName(r.label),
  };
  return <BottomNavBase {...props} classes={classes} />;
}
