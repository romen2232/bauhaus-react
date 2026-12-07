import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type TagPlayfulOwnProps = {
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  children: ReactNode;
};
export type TagSoftOwnProps = { tone?: SoftTone; children: ReactNode };
export type TagSwissOwnProps = { children: ReactNode };
