import type { ReactNode } from "react";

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
