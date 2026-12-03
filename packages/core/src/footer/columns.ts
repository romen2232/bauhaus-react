/** How many columns a footer lays out per row from the md width: the column count clamped to 1..6. */
export function footerColumns(count: number): 1 | 2 | 3 | 4 | 5 | 6 {
  return Math.min(Math.max(count, 1), 6) as 1 | 2 | 3 | 4 | 5 | 6;
}
