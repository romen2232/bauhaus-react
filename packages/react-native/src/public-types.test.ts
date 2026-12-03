import type {
  ChartDatum, ChartSeries, CompositionCell, CompositionSize, MosaicTile, PatternKind, RibbonAngle, ShapeFill, ShapeKind, ShapeMosaicCols, ShapeRotation,
} from "./index";

// Type-only: fails `tsc` when the native index stops exporting a shared public type.
it("exports the shared chart and decoration types", () => {
  const d: ChartDatum = { label: "a", value: 1 };
  const s: ChartSeries = { id: "a", label: "A", data: [d] };
  const kinds: [ShapeKind, ShapeRotation, ShapeFill, PatternKind, RibbonAngle, ShapeMosaicCols, CompositionSize] = ["circle", 0, "solid", "checker", 6, 3, 3];
  const tile: MosaicTile = { kind: "circle", color: "red" };
  const cell: CompositionCell = { col: 1, row: 1, node: null };
  expect([s, kinds, tile, cell]).toHaveLength(4);
});
