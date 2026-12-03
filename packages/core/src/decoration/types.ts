import type { FillColor } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type ShapeKind = "circle" | "quarter" | "half" | "triangle" | "square" | "bar";
export type ShapeRotation = 0 | 90 | 180 | 270;
export type ShapeFill = "solid" | "outline" | "pattern";
export type PatternKind = "hatch-vertical" | "hatch-horizontal" | "checker" | "grid-paper" | "halftone" | "grain";
export type RibbonAngle = -12 | -6 | 6 | 12;

export type MosaicTile = {
  kind: ShapeKind;
  color: FillColor;
  rotate?: ShapeRotation;
  /** Cell background behind the shape. Defaults to paper. */
  background?: FillColor;
};
export type ShapeMosaicCols = 2 | 3 | 4 | 5 | 6;

type Track = 1 | 2 | 3 | 4 | 5 | 6;
export type CompositionSize = 2 | 3 | 4 | 5 | 6;
export type CompositionCell = {
  col: Track;
  row: Track;
  colSpan?: Track;
  rowSpan?: Track;
  node: ReactNode;
};

export type ShapeOwnProps = {
  kind: ShapeKind;
  color?: FillColor;
  rotate?: ShapeRotation;
  /** Slow continuous rotation; off for users who prefer reduced motion. */
  spin?: boolean;
  /** `solid` (default) fills with colour; `outline` draws a 2px stroke; `pattern` fills with a Pattern. */
  fill?: ShapeFill;
  /** Pattern used when `fill="pattern"`. */
  pattern?: PatternKind;
};
export type PatternOwnProps = {
  kind: PatternKind;
  /** Line/dot colour. */
  color?: FillColor;
};
export type ShapeMosaicOwnProps = { cols: ShapeMosaicCols; tiles: MosaicTile[] };
export type RibbonOwnProps = { text: string; angle?: RibbonAngle; color?: FillColor };
export type StampOwnProps = { text: string; color?: FillColor; spin?: boolean };
export type SkewBarOwnProps = {
  color?: FillColor;
  /** Colour of the flat offset duplicate behind the bar (the "Bauhaus shadow"). None when omitted. */
  shadowColor?: FillColor;
  /** Optional text on the bar (decorative). */
  label?: string;
};
export type KineticRuleOwnProps = { color?: FillColor };
export type CompositionOwnProps = { cols: CompositionSize; rows: CompositionSize; cells: CompositionCell[] };
