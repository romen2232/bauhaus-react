import type { ReactNode } from "react";
import type { FillColor } from "@bauhaus/tokens";

export type DisplayHeadingSize = "xl" | "2xl" | "3xl" | "4xl";

export type DisplayHeadingOwnProps = {
  /** Heading level to render. Pick it for the document outline; `size` controls the look. Native has no heading levels and ignores it. */
  as?: "h1" | "h2" | "h3";
  /** Type size, from `xl` to the poster-sized `4xl`. On web each size grows from the md breakpoint. */
  size?: DisplayHeadingSize;
  /**
   * Draw an offset copy behind the text. Decorative only.
   * @default false
   */
  echo?: boolean;
};

export type SectionLabelOwnProps = {
  /** Short marker shown in parentheses, e.g. "P" → "(P)". */
  marker: string;
};

export type QuoteBlockOwnProps = {
  /** Who or what is quoted; shown under the quotation. Omitted, there is no attribution line. */
  cite?: ReactNode;
};

/** Text colours allowed for giant numerals. Yellow is excluded: it fails contrast as text. */
export type NumberColor = "ink" | "red" | "blue";

export type BigNumberOwnProps = {
  /** The figure to show large, already formatted (for example `"98%"`). */
  value: ReactNode;
  /** Small uppercase line above the figure, naming it. */
  label?: ReactNode;
  /** Muted line under the figure, for context such as a period or a source. */
  caption?: ReactNode;
  /** Colour of the figure. */
  color?: NumberColor;
};

export type IndexCounterOwnProps = {
  /** 1-based position. */
  current: number;
  /** Number of items. When given, the counter reads `01 / 05` and is announced as "1 of 5"; omitted, only `current` shows. */
  total?: number;
  /** Minimum digits shown (zero-padded). */
  pad?: number;
};

export type NumberStepperOwnProps = {
  /** The current number, shown large. */
  value: number;
  /** How many upcoming numbers are ghosted after the current one. */
  ahead?: 1 | 2;
  /** Minimum digits shown (zero-padded). */
  pad?: number;
};

export type WordmarkOwnProps = {
  /** Element to render. Use `p` when the page already has an `h1`. On native only `h1` is announced as a header. */
  as?: "h1" | "p";
};

export type ContainerOwnProps = {
  /** Element to render, to give the container landmark meaning. Native always renders a `View`. */
  as?: "div" | "section" | "main" | "header" | "footer";
};

export type GridCols = 1 | 2 | 3 | 4 | 5 | 6 | 12;
export type GridGap = "none" | "sm" | "md" | "lg";

export type GridOwnProps = {
  /** Number of equal columns. */
  cols?: GridCols;
  /** Space between cells. Ignored when `ruled` is set. */
  gap?: GridGap;
  /**
   * Draw 1px rules between cells and around the grid. Forces a 1px gap.
   * @default false
   */
  ruled?: boolean;
};

export type RuledListOffset = 0 | 1 | 2 | 3;
export type RuledListItem = {
  /** What the row shows. */
  content: ReactNode;
  /**
   * Indents the row in eighths of its width (0, 12.5%, 25% or 37.5%) for staggered layouts.
   * @default 0
   */
  offset?: RuledListOffset;
};
export type RuledListOwnProps = {
  /** The rows, in order. Each `RuledListItem` is one line sitting on a 1px rule. */
  items: RuledListItem[];
};

export type StatColumnItem = {
  /** Small uppercase line above the figure. */
  label: ReactNode;
  /** The figure, shown large and already formatted. */
  value: ReactNode;
  /** A line of text under the figure. */
  title?: ReactNode;
  /** Further muted entries listed under the title, one per line. */
  list?: ReactNode[];
};
export type StatColumnsOwnProps = {
  /** One `StatColumnItem` per column. From the md breakpoint up to four share a row; below it they stack. */
  items: StatColumnItem[];
};

export type TimelineItem = {
  /** Large marker for the entry, and the `datetime` of its `<time>` element on web. It is also the list key, so keep it unique. */
  year: string;
  /** What happened; shown next to the year. */
  content: ReactNode;
};
export type TimelineOwnProps = {
  /** The entries, rendered in the order given (the component does not sort them). Each is a `TimelineItem`. */
  items: TimelineItem[];
};

export type StepperStep = {
  /** Text or content shown beside the numbered dot. */
  label: ReactNode;
  /**
   * Fill of the dot, usable to encode a state or category. The number inside picks a readable text colour. The line between dots is not affected.
   * @default "ink"
   */
  color?: FillColor;
};
export type StepperOwnProps = {
  /** The steps, in order, top to bottom. Each one is a `StepperStep`; its number is its position in the array, starting at 1. */
  steps: StepperStep[];
  /** 0-based index of the step in progress: it gets an outline and `aria-current="step"` on web. An index outside the array marks no step. */
  current: number;
};

export type ProgressRuleOwnProps = {
  /** Progress from 0 to 1. Out-of-range values are clamped; NaN counts as 0. */
  value: number;
  /** Accessible name. Without it the rule is decorative and hidden from assistive tech. */
  label?: string;
  /** Colour of the filled part. */
  color?: FillColor;
};

export type AvatarRings = 0 | 1 | 2 | 3;
export type AvatarSize = "sm" | "md" | "lg";
export type AvatarOwnProps = {
  /** Required: describe the person, or pass "" if the image is purely decorative. */
  alt: string;
  /** Concentric outline circles drawn behind the portrait (BauhausConcept). */
  rings?: AvatarRings;
  /** Diameter of the portrait: 40px, 64px or 128px. */
  size?: AvatarSize;
};

export type MediaBlockOwnProps = {
  /** URL of the image. Use a cut-out with a transparent background so the colour block shows through. */
  src: string;
  /** Alternative text of the image; pass `""` if it is purely decorative. */
  alt: string;
  /** Colour of the flat block behind the lower part of the image. */
  color?: FillColor;
};
