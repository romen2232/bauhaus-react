import type { ReactNode } from "react";

export type FooterOwnProps = {
  /** One entry per column. From the md breakpoint the grid has as many columns as entries, up to six. */
  columns: ReactNode[];
  /** Full-width row under the columns, for legal text and the like. */
  bottom?: ReactNode;
};
