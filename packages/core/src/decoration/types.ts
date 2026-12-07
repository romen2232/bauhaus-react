import type { FillColor } from "@bauhaus/tokens";
import type { ReactNode } from "react";

export type ShapeKind = "circle" | "quarter" | "half" | "triangle" | "square" | "bar";
export type ShapeRotation = 0 | 90 | 180 | 270;
export type ShapeFill = "solid" | "outline" | "pattern";
export type PatternKind = "hatch-vertical" | "hatch-horizontal" | "checker" | "grid-paper" | "halftone" | "grain";
export type RibbonAngle = -12 | -6 | 6 | 12;

export type MosaicTile = {
  /** Shape drawn in the tile. */
  kind: ShapeKind;
  /** Colour of the shape. */
  color: FillColor;
  /**
   * Clockwise rotation of the shape, in degrees.
   * @default 0
   */
  rotate?: ShapeRotation;
  /**
   * Cell background behind the shape.
   * @default "paper"
   */
  background?: FillColor;
};
export type ShapeMosaicCols = 2 | 3 | 4 | 5 | 6;

type Track = 1 | 2 | 3 | 4 | 5 | 6;
export type CompositionSize = 2 | 3 | 4 | 5 | 6;
export type CompositionCell = {
  /** Grid column the cell starts in, counting from 1. */
  col: Track;
  /** Grid row the cell starts in, counting from 1. */
  row: Track;
  /**
   * Number of columns the cell covers.
   * @default 1
   */
  colSpan?: Track;
  /**
   * Number of rows the cell covers.
   * @default 1
   */
  rowSpan?: Track;
  /** What the cell draws, usually a `Shape` or `Pattern`. */
  node: ReactNode;
};

export type ShapeOwnProps = {
  /** Which primitive to draw. */
  kind: ShapeKind;
  /** Colour of the fill, outline or pattern. */
  color?: FillColor;
  /** Clockwise rotation in degrees. */
  rotate?: ShapeRotation;
  /** Slow continuous rotation; off for users who prefer reduced motion. */
  spin?: boolean;
  /** `solid` (default) fills with colour; `outline` draws a 2px stroke; `pattern` fills with a Pattern. */
  fill?: ShapeFill;
  /** Pattern used when `fill="pattern"`. */
  pattern?: PatternKind;
};
export type PatternOwnProps = {
  /** Which pattern to draw. */
  kind: PatternKind;
  /** Line/dot colour. */
  color?: FillColor;
};
export type ShapeMosaicOwnProps = {
  /** Number of tiles per row. */
  cols: ShapeMosaicCols;
  /** The tiles, filled left to right, top to bottom. Each is a `MosaicTile`; every tile is square. */
  tiles: MosaicTile[];
};
export type RibbonOwnProps = {
  /** Words repeated along the band. */
  text: string;
  /** Tilt of the band in degrees; negative rises to the right. */
  angle?: RibbonAngle;
  /** Colour of the band; the text colour is chosen for contrast. */
  color?: FillColor;
};
export type StampOwnProps = {
  /** Words set around the circle; also the accessible name of the badge. */
  text: string;
  /** Colour of the badge. */
  color?: FillColor;
  /** Rotate the lettering continuously; off for users who prefer reduced motion. */
  spin?: boolean;
};
export type SkewBarOwnProps = {
  /** Colour of the bar. */
  color?: FillColor;
  /** Colour of the flat offset duplicate behind the bar (the "Bauhaus shadow"). None when omitted. */
  shadowColor?: FillColor;
  /** Optional text on the bar (decorative). */
  label?: string;
};
export type KineticRuleOwnProps = {
  /** Colour of the rule and its dot. */
  color?: FillColor;
};
export type CompositionOwnProps = {
  /** Number of grid columns. */
  cols: CompositionSize;
  /** Number of grid rows. */
  rows: CompositionSize;
  /** What goes where. Each `CompositionCell` is placed explicitly by column and row. */
  cells: CompositionCell[];
};
