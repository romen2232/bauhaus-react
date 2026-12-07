import { topBarPlayfulRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TopBarBase } from "../../_base/TopBar/TopBarBase.js";

export type TopBarPlayfulProps = ComponentProps<"header"> & TopBarOwnProps;

// Web-only literals: ruled cells (`divide-x-2`) and meta shown from the md breakpoint.
const DIVIDE = "divide-x-2 divide-bh-ink";
const META_FROM_MD = "hidden md:block";

/** Site header made of ruled cells. */
export function TopBarPlayful(props: TopBarPlayfulProps) {
  const r = topBarPlayfulRecipe();
  const classes = {
    root: cn(toClassName(r.root), DIVIDE),
    brand: toClassName(r.brand),
    meta: cn(toClassName(r.meta), META_FROM_MD),
    action: toClassName(r.action),
  };
  return <TopBarBase {...props} classes={classes} />;
}
