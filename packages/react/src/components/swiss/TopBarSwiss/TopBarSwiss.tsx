import { topBarSwissRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TopBarBase } from "../../_base/TopBar/TopBarBase.js";

export type TopBarSwissProps = ComponentProps<"header"> & TopBarOwnProps;

// Web-only literals: hairline-divided cells (`divide-x`) and meta shown from the md breakpoint.
const DIVIDE = "divide-x divide-bh-rule";
const META_FROM_MD = "hidden md:block";

/** Swiss site header made of paper-white cells divided by hairlines. */
export function TopBarSwiss(props: TopBarSwissProps) {
  const r = topBarSwissRecipe();
  const classes = {
    root: cn(toClassName(r.root), DIVIDE),
    brand: toClassName(r.brand),
    meta: cn(toClassName(r.meta), META_FROM_MD),
    action: toClassName(r.action),
  };
  return <TopBarBase {...props} classes={classes} />;
}
