import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

type Common = {
  /** Trailing action, e.g. a `+` icon button. */
  action?: ReactNode;
  children?: ReactNode;
};

export type StackCardPlayfulOwnProps = Common & { color?: FillColor };
export type StackCardSoftOwnProps = Common & { tone?: SoftTone };
export type StackCardSwissOwnProps = Common;
