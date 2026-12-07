import type { FillColor, SoftTone } from "@bauhaus/tokens";
import type { ReactNode } from "react";

type Common = {
  href: string;
  /** Giant drop-cap letter (decorative). */
  initial: string;
  title: string;
  description?: ReactNode;
  /** Illustration or image (decorative). */
  media?: ReactNode;
  /** Web heading level of the title. Native has no heading levels, so it is accepted and ignored. */
  headingLevel?: 2 | 3;
  /** Derive the link name from visible content instead of the title alone. */
  includeVisibleTextInName?: boolean;
};

export type ProjectCardPlayfulOwnProps = Common & {
  /** Fill colour. Defaults to yellow. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
  /** Tag defaults to ink so it stays visible on any fill. */
  tag?: {
    label: string;
    tone?: FillColor;
    /** @deprecated Renamed to `tone` in 1.0. */
    color?: never;
  };
};
export type ProjectCardSoftOwnProps = Common & {
  /** Tone of the header block; encodes category. */
  tone?: SoftTone;
  tag?: { label: string; tone?: SoftTone };
};
export type ProjectCardSwissOwnProps = Common & { tag?: { label: string } };
