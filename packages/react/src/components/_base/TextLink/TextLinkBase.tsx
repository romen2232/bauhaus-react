import type { TextLinkOwnProps } from "@bauhaus/core";
import { ARROW_GLYPH, type TextLinkArrow } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";

export type { TextLinkArrow };

export type TextLinkBaseProps = ComponentProps<"a"> & Pick<TextLinkOwnProps, "href"> & {
  /** Optional trailing arrow; decorative, so it never joins the accessible name. */
  arrow?: TextLinkArrow;
  classes: { root: string; arrow: string };
};

/** Internal: inline text link with an optional trailing arrow. */
export function TextLinkBase({ arrow, classes, className, children, ...props }: TextLinkBaseProps) {
  return (
    <a className={cn(classes.root, className)} {...props}>
      {children}
      {arrow && (
        <span aria-hidden="true" className={classes.arrow}>
          {ARROW_GLYPH[arrow]}
        </span>
      )}
    </a>
  );
}
