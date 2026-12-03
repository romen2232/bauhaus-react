import type { DonutMarks } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";

/** The class functions `DonutChartBase` takes, from a look's SVG marks. */
export function donutClasses(marks: DonutMarks) {
  return {
    mark: (i: number, isHighlighted: boolean, highlightIndex: number) => toSvgClassName(marks.slice(i, isHighlighted, highlightIndex)),
    swatch: (i: number, isHighlighted: boolean, highlightIndex: number) => toSvgClassName(marks.swatch(i, isHighlighted, highlightIndex)),
    track: toSvgClassName(marks.track),
  };
}
