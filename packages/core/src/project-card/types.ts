import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

type Common = {
  /** Where the card goes. The whole card is one link. */
  href: string;
  /** Giant drop-cap letter (decorative). */
  initial: string;
  /** Heading of the card and, by default, the accessible name of the link. */
  title: string;
  /** Short text under the title. */
  description?: ReactNode;
  /** Illustration or image (decorative). */
  media?: ReactNode;
  /**
   * Web heading level of the title. Native has no heading levels, so it is accepted and ignored.
   * @default 3
   */
  headingLevel?: 2 | 3;
  /**
   * Derive the link name from visible content instead of the title alone.
   * @default false
   */
  includeVisibleTextInName?: boolean;
};

export type ProjectCardPlayfulOwnProps = Common & {
  /** Fill colour. Defaults to yellow. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  /** Small label on the card. Its fill defaults to ink so it stays visible on any card colour. */
  tag?: {
    /** Text of the tag. */
    label: string;
    /**
     * Fill colour of the tag.
     * @default "ink"
     */
    tone?: FillColor;
    /** @deprecated Renamed to `tone` in 1.0. */
    color?: never;
  };
};
export type ProjectCardSoftOwnProps = Common & {
  /** Tone of the header block; encodes category. */
  tone?: SoftTone;
  /** Small label on the header block. */
  tag?: {
    /** Text of the tag. */
    label: string;
    /**
     * Tone of the tag.
     * @default "neutral"
     */
    tone?: SoftTone;
  };
};
export type ProjectCardSwissOwnProps = Common & {
  /** Small label on the card. */
  tag?: {
    /** Text of the tag. */
    label: string;
  };
};
