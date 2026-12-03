import { topBarSoftRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TopBarBase } from "../../_base/TopBar/TopBarBase.js";

export type TopBarSoftProps = ComponentProps<"header"> & TopBarOwnProps;

// Web-only literal: meta shown from the md breakpoint.
const META_FROM_MD = "hidden md:block";

/** Soft site header: a tonal sand bar with a rounded bottom and no rules. */
export function TopBarSoft(props: TopBarSoftProps) {
  const r = topBarSoftRecipe();
  const classes = {
    root: toClassName(r.root),
    brand: toClassName(r.brand),
    meta: cn(toClassName(r.meta), META_FROM_MD),
    action: toClassName(r.action),
  };
  return <TopBarBase {...props} classes={classes} />;
}
