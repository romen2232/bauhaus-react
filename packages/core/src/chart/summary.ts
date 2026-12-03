import type { ChartTable } from "./types.ts";

/**
 * The spoken form of a chart's data table, for a native screen reader:
 * `"<title>. <h0> <row0>: <h1> <cell1>, <h2> <cell2>; <next row>. <footer>."`
 */
export function chartSummary(title: string, table: ChartTable): string {
  if (table.rows.length === 0) return `${title}. No data.`;
  const rows = table.rows.map((row) => {
    const [first = "", ...rest] = row;
    const cells = rest.map((cell, i) => `${table.headers[i + 1] ?? ""} ${cell}`.trim()).join(", ");
    return `${table.headers[0] ?? ""} ${first}: ${cells}`.trim();
  });
  const footer = table.footer ? ` ${table.footer.join(" ")}.` : "";
  return `${title}. ${rows.join("; ")}.${footer}`;
}
