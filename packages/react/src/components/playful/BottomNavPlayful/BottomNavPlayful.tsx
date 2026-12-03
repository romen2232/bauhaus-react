import { bottomNavPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { BottomNavBase, type BottomNavBaseProps } from "../../_base/BottomNav/BottomNavBase.js";

export type BottomNavPlayfulProps = Omit<BottomNavBaseProps, "classes">;

// Web-only: the ink focus ring is invisible on the ink bar, so the ring is paper.
const LINK_FOCUS = "focus-visible:outline-bh-paper";

/** Ink bottom bar; the current destination gets a yellow pill (Mobile). */
export function BottomNavPlayful(props: BottomNavPlayfulProps) {
  const r = bottomNavPlayfulRecipe();
  const classes = {
    root: toClassName(r.root),
    list: toClassName(r.list),
    item: toClassName(r.item),
    link: cn(toClassName(r.link), LINK_FOCUS),
    icon: toClassName(r.icon),
    label: toClassName(r.label),
  };
  return <BottomNavBase {...props} classes={classes} />;
}
