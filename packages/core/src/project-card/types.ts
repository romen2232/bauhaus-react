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
  color?: FillColor;
  /** Tag defaults to ink so it stays visible on any fill. */
  tag?: { label: string; color?: FillColor };
};
export type ProjectCardSoftOwnProps = Common & {
  /** Tone of the header block; encodes category. */
  tone?: SoftTone;
  tag?: { label: string; tone?: SoftTone };
};
export type ProjectCardSwissOwnProps = Common & { tag?: { label: string } };
