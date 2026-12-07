import type { ReactNode } from "react";

export type CardOwnProps = {
  /** Content above the body, in its own slot. Not rendered when omitted. */
  header?: ReactNode;
  /** Content below the body, in its own slot. Not rendered when omitted. */
  footer?: ReactNode;
  /** Makes the whole card one link; avoid putting other links or buttons inside it. */
  href?: string;
  /** Body of the card. */
  children?: ReactNode;
};

/** What a card recipe varies on: a linked card is interactive. */
export type CardRecipeOptions = { linked: boolean };
