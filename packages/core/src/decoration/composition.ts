import type { CompositionCell, CompositionSize } from "./types.ts";

/**
 * A cell's rectangle as percentages of its grid. Spans that run past the grid are clipped to it, so a
 * cell never leaves the grid.
 */
export function compositionRect(cell: CompositionCell, cols: CompositionSize, rows: CompositionSize): { left: string; top: string; width: string; height: string } {
  const axis = (start: number, span: number, count: number) => {
    const from = Math.min(start - 1, count);
    const length = Math.max(0, Math.min(span, count - from));
    return { offset: `${(100 * from) / count}%`, length: `${(100 * length) / count}%` };
  };
  const x = axis(cell.col, cell.colSpan ?? 1, cols);
  const y = axis(cell.row, cell.rowSpan ?? 1, rows);
  return { left: x.offset, top: y.offset, width: x.length, height: y.length };
}
