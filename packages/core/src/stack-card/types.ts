import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

type Common = {
  /** Trailing action, e.g. a `+` icon button. */
  action?: ReactNode;
  /** Content of the card, beside the spine. */
  children?: ReactNode;
};

export type StackCardPlayfulOwnProps = Common & {
  /** Spine colour. Defaults to red. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};
export type StackCardSoftOwnProps = Common & {
  /** Tone of the spine; use it to encode a category. */
  tone?: SoftTone;
};
export type StackCardSwissOwnProps = Common & {
  /**
   * Draw the spine in the Swiss accent instead of ink. Use it for at most one card per view.
   * @default false
   */
  accent?: boolean;
};
