import { footerColumns, footerSwissRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { FooterBase } from "../../_base/Footer/FooterBase.js";

export type FooterSwissProps = ComponentProps<"footer"> & FooterOwnProps;

// One column on mobile; up to six from md. Literal classes for the consumer's Tailwind scan.
const MD_COLS = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5", "md:grid-cols-6"];

// Web-only: the hairline grid is the gap-px trick, cells painted paper-white over a rule-coloured grid.
const GRID_RULED_WHITE = "gap-px bg-bh-rule [&>*]:bg-bh-paper-white";

/** Swiss footer built from paper-white cells separated by a hairline grid. */
export function FooterSwiss(props: FooterSwissProps) {
  const r = footerSwissRecipe();
  const grid = cn("grid grid-cols-1", toClassName(r.grid), GRID_RULED_WHITE, MD_COLS[footerColumns(props.columns.length) - 1]);
  return (
    <FooterBase
      {...props}
      classes={{ root: toClassName(r.root), grid, column: toClassName(r.column), bottom: toClassName(r.bottom) }}
    />
  );
}
