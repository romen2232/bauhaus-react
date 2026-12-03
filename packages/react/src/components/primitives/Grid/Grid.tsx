import type { GridCols, GridGap, GridOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";

export type { GridCols, GridGap };

export type GridProps = ComponentProps<"div"> & GridOwnProps;

const COLS: Record<GridCols, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  12: "grid-cols-12",
};

const GAPS: Record<GridGap, string> = {
  none: "gap-0",
  sm: "gap-2",
  md: "gap-6",
  lg: "gap-10",
};

/** Ruled-grid classes, shared with skins that draw the same grid lines. Not part of the public API. */
export const GRID_RULED = "gap-px bg-bh-rule border border-bh-rule [&>*]:bg-bh-paper";
const RULED = GRID_RULED;

/** Modular layout grid; `ruled` makes the grid lines visible, Bauhaus-style. */
export function Grid({ cols = 12, gap = "md", ruled = false, className, ...props }: GridProps) {
  return <div className={cn("grid", COLS[cols], ruled ? RULED : GAPS[gap], className)} {...props} />;
}
