import type { LineMarks } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";

/** The class functions `LineChartBase` takes, from a look's SVG marks. */
export function lineClasses(marks: LineMarks) {
  return {
    line: (i: number) => toSvgClassName(marks.line(i)),
    casing: marks.casing ? toSvgClassName(marks.casing) : "",
    point: (i: number, isHighlighted: boolean) => toSvgClassName(marks.point(i, isHighlighted)),
  };
}
