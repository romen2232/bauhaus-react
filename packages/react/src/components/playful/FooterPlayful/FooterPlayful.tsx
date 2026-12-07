import { footerColumns, footerPlayfulRecipe } from "@bauhaus/core";
import type { FooterOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { FooterBase } from "../../_base/Footer/FooterBase.js";

export type FooterPlayfulProps = ComponentProps<"footer"> & FooterOwnProps;

// One column on mobile; up to six from md. Literal classes for the consumer's Tailwind scan.
const MD_COLS = ["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5", "md:grid-cols-6"];

/** 2px ink rules between cells, like every other Playful surface (the Grid primitive keeps its 1px hairline). */
const GRID_RULED_PLAYFUL = "gap-0.5 bg-bh-ink border-2 border-bh-ink [&>*]:bg-bh-paper";

/** Ruled grid footer. */
export function FooterPlayful(props: FooterPlayfulProps) {
  const r = footerPlayfulRecipe();
  const grid = cn("grid grid-cols-1", toClassName(r.grid), GRID_RULED_PLAYFUL, MD_COLS[footerColumns(props.columns.length) - 1]);
  return (
    <FooterBase
      {...props}
      classes={{ root: toClassName(r.root), grid, column: toClassName(r.column), bottom: toClassName(r.bottom) }}
    />
  );
}
