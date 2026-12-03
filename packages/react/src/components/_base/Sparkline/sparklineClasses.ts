import type { SparklineMarks } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";

/** The class entries `SparklineBase` takes, from a look's SVG marks. */
export function sparklineClasses(marks: SparklineMarks) {
  return {
    line: toSvgClassName(marks.line),
    casing: marks.casing ? toSvgClassName(marks.casing) : "",
    dot: (isHighlighted: boolean) => toSvgClassName(marks.dot(isHighlighted)),
  };
}
