import type { ReactNode } from "react";
import type { FillColor } from "@bauhaus/tokens";

export type DisplayHeadingSize = "xl" | "2xl" | "3xl" | "4xl";

export type DisplayHeadingOwnProps = {
  as?: "h1" | "h2" | "h3";
  size?: DisplayHeadingSize;
  /** Draw an offset copy behind the text. Decorative only. */
  echo?: boolean;
};

export type SectionLabelOwnProps = {
  /** Short marker shown in parentheses, e.g. "P" → "(P)". */
  marker: string;
};

export type QuoteBlockOwnProps = { cite?: ReactNode };

/** Text colours allowed for giant numerals. Yellow is excluded: it fails contrast as text. */
export type NumberColor = "ink" | "red" | "blue";

export type BigNumberOwnProps = {
  value: ReactNode;
  label?: ReactNode;
  caption?: ReactNode;
  color?: NumberColor;
};

export type IndexCounterOwnProps = {
  /** 1-based position. */
  current: number;
  total?: number;
  /** Minimum digits shown (zero-padded). */
  pad?: number;
};

export type NumberStepperOwnProps = {
  value: number;
  /** How many upcoming numbers are ghosted after the current one. */
  ahead?: 1 | 2;
  /** Minimum digits shown (zero-padded). */
  pad?: number;
};

export type WordmarkOwnProps = { as?: "h1" | "p" };

export type ContainerOwnProps = { as?: "div" | "section" | "main" | "header" | "footer" };

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12;
export type GridGap = "none" | "sm" | "md" | "lg";

export type GridOwnProps = {
  cols?: GridCols;
  gap?: GridGap;
  /** Draw 1px rules between cells and around the grid. Forces a 1px gap. */
  ruled?: boolean;
};

export type RuledListOffset = 0 | 1 | 2 | 3;
export type RuledListItem = { content: ReactNode; offset?: RuledListOffset };
export type RuledListOwnProps = { items: RuledListItem[] };

export type StatColumnItem = {
  label: ReactNode;
  value: ReactNode;
  title?: ReactNode;
  list?: ReactNode[];
};
export type StatColumnsOwnProps = { items: StatColumnItem[] };

export type TimelineItem = { year: string; content: ReactNode };
export type TimelineOwnProps = { items: TimelineItem[] };

export type StepperStep = { label: ReactNode; color?: FillColor };
export type StepperOwnProps = {
  steps: StepperStep[];
  /** 0-based index of the current step. */
  current: number;
};

export type ProgressRuleOwnProps = {
  /** Progress from 0 to 1. Out-of-range values are clamped; NaN counts as 0. */
  value: number;
  /** Accessible name. Without it the rule is decorative and hidden from assistive tech. */
  label?: string;
  color?: FillColor;
};

export type AvatarRings = 0 | 1 | 2 | 3;
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarOwnProps = {
  /** Required: describe the person, or pass "" if the image is purely decorative. */
  alt: string;
  /** Concentric outline circles drawn behind the portrait (BauhausConcept). */
  rings?: AvatarRings;
  size?: AvatarSize;
};

export type MediaBlockOwnProps = {
  src: string;
  alt: string;
  color?: FillColor;
};
