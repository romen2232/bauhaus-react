import { arrowLinkRecipe, type ArrowLinkDirection, type ArrowLinkOwnProps, type ArrowLinkSize } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";

export type { ArrowLinkDirection, ArrowLinkSize };

export type ArrowLinkProps = ComponentProps<"a"> & Omit<ArrowLinkOwnProps, "children">;

// Web-only: `md:` breakpoint step and the group-hover nudge have no native meaning.
const HERO_WIDE = "md:text-8xl";
const NUDGE: Record<ArrowLinkDirection, string> = {
  right: "motion-safe:group-hover:translate-x-1",
  "up-right": "motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1",
};
const GLYPH: Record<ArrowLinkDirection, string> = { right: "→", "up-right": "↗" };

/** Text link with a directional arrow. */
export function ArrowLink({ direction = "right", size = "md", className, children, ...props }: ArrowLinkProps) {
  const { root, arrow } = arrowLinkRecipe({ size, direction });
  return (
    <a className={cn(toClassName(root), size === "hero" && HERO_WIDE, className)} {...props}>
      {children}
      <span aria-hidden="true" className={cn(toClassName(arrow), NUDGE[direction])}>
        {GLYPH[direction]}
      </span>
    </a>
  );
}
