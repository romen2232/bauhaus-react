import { tablePlayfulRecipe, tableSoftRecipe, tableSwissRecipe } from "@bauhaus/core";
import type { TableRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../adapter/to-class-name.js";
import type { TableBaseClasses } from "../components/_base/Table/tableTypes.js";
import { cn } from "./cn.js";
import { TABLE_RAC_FOCUS } from "./styles.js";

/** The class set of a table recipe, with the web-only literals appended: the focus ring, the scroll wrapper, `border-collapse` and the data-attribute hover. */
const tableClasses = (r: TableRecipe, hover: string): TableBaseClasses => ({
  wrapper: cn(toClassName(r.wrapper), "overflow-x-auto"),
  table: cn(toClassName(r.table), "border-collapse"),
  header: "",
  column: cn(toClassName(r.column), TABLE_RAC_FOCUS),
  columnSortable: "cursor-pointer",
  columnSorted: toClassName(r.columnSorted),
  sortIcon: toClassName(r.sortIcon),
  body: "",
  row: cn(toClassName(r.row), TABLE_RAC_FOCUS),
  rowActionable: cn(toClassName(withoutHover(r.rowActionable)), "cursor-pointer", hover),
  cell: cn(toClassName(r.cell), TABLE_RAC_FOCUS),
  rowHeaderCell: toClassName(r.rowHeaderCell),
  alignEnd: toClassName(r.alignEnd),
  empty: toClassName(r.empty),
});

/** Playful table: framed, yellow header row, 2px ink row rules. Static literals only. */
export const TABLE_PLAYFUL_CLASSES: TableBaseClasses = tableClasses(tablePlayfulRecipe(), "data-[hovered]:bg-bh-paper");

/** Soft table: rows on a sand panel, alternate rows lightened, no rules. */
export const TABLE_SOFT_CLASSES: TableBaseClasses = tableClasses(tableSoftRecipe(), "data-[hovered]:bg-bh-paper/80");

/** Swiss table: no frame, 1px ink header rule, 1px hairline row rules, tabular numerals. */
export const TABLE_SWISS_CLASSES: TableBaseClasses = tableClasses(tableSwissRecipe(), "data-[hovered]:bg-bh-rule/50");
