import type { ReactNode } from "react";

export type TopBarOwnProps = {
  brand: ReactNode;
  /** Small info cells, shown from the md breakpoint up. */
  meta?: ReactNode[];
  /** Right-aligned cell (menu button, CTA). */
  action?: ReactNode;
};
