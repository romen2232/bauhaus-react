import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type TagPlayfulOwnProps = {
  /** Fill colour of the tag; the text colour is chosen for contrast. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  /** Text of the tag. */
  children: ReactNode;
};
export type TagSoftOwnProps = {
  /** Meaning-carrying tone of the tag; the text colour is chosen for contrast. */
  tone?: SoftTone;
  /** Text of the tag. */
  children: ReactNode;
};
export type TagSwissOwnProps = {
  /** Text of the tag. */
  children: ReactNode;
};
