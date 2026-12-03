import type { ReactNode } from "react";

export type CardOwnProps = {
  header?: ReactNode;
  footer?: ReactNode;
  /** Makes the whole card one link. */
  href?: string;
  children?: ReactNode;
};

/** What a card recipe varies on: a linked card is interactive. */
export type CardRecipeOptions = { linked: boolean };
