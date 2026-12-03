import { footerColumns, footerSoftRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { FooterBase } from "../../_base/Footer/FooterBase.js";

export type FooterSoftProps = ComponentProps<"footer"> & FooterOwnProps;

// One column on mobile; up to six from md. Literal classes for the consumer's Tailwind scan.
const MD_COLS = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5", "md:grid-cols-6"];

// Web-only selector: nested links default to an ink focus ring, invisible on charcoal, so switch them to paper.
const NESTED_FOCUS = "[&_:focus-visible]:outline-bh-paper";

/** Soft footer: a rounded charcoal panel; columns separated by space, not rules. */
export function FooterSoft(props: FooterSoftProps) {
  const r = footerSoftRecipe();
  const grid = cn("grid grid-cols-1", toClassName(r.grid), MD_COLS[footerColumns(props.columns.length) - 1]);
  return (
    <FooterBase
      {...props}
      classes={{ root: cn(toClassName(r.root), NESTED_FOCUS), grid, column: toClassName(r.column), bottom: toClassName(r.bottom) }}
    />
  );
}
