import { bottomNavSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { BottomNavBase, type BottomNavBaseProps } from "../../_base/BottomNav/BottomNavBase.js";

export type BottomNavSoftProps = Omit<BottomNavBaseProps, "classes">;

// Web-only: the current-item dot is an `after:` pseudo-element (native draws a View from `current.dot`),
// and the ink focus ring is invisible on the charcoal bar, so the ring is paper.
const DOT =
  "after:absolute after:inset-x-0 after:bottom-1 after:mx-auto after:hidden after:size-1.5 after:rounded-full after:content-[''] aria-[current=page]:after:block aria-[current=page]:after:bg-bh-yellow";
const LINK_FOCUS = "focus-visible:outline-bh-paper";

/** Soft bottom bar: rounded charcoal, the current destination in paper with a yellow dot (Mobile). */
export function BottomNavSoft(props: BottomNavSoftProps) {
  const r = bottomNavSoftRecipe();
  const classes = {
    root: toClassName(r.root),
    list: toClassName(r.list),
    item: toClassName(r.item),
    link: cn(toClassName(r.link), DOT, LINK_FOCUS),
    icon: toClassName(r.icon),
    label: toClassName(r.label),
  };
  return <BottomNavBase {...props} classes={classes} />;
}
