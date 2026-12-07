import type { ChartMarks, SparklineMarks, SparklineOwnProps } from "@bauhaus/core";
import { SPARKLINE_DEFAULT_HEIGHT, formatNumber, sparklineLayout } from "@bauhaus/core";
import { Circle, Path } from "react-native-svg";
import { toSvgProps } from "../../../adapter/to-svg-props";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { ChartFrame, type ChartFrameStyles } from "../ChartFrame/ChartFrame";

export type SparklineProps = SparklineOwnProps & NativeViewExtras & NativeRefExtras;

export type SparklineBaseProps = SparklineProps & {
  frame: ChartFrameStyles;
  sparkMarks: SparklineMarks;
};

const DOT_RADIUS = 3;

/** Internal: a compact trend line. No axes, tooltip or hit areas; the spoken summary carries the values. */
export function SparklineBase({
  title,
  hideTitle,
  height = SPARKLINE_DEFAULT_HEIGHT,
  formatValue = formatNumber,
  data,
  highlight,
  frame,
  sparkMarks,
  style,
  testID,
  ref,
}: SparklineBaseProps) {
  const { table } = sparklineLayout({ data, width: 0, height, highlight, formatValue });
  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);

  return (
    <ChartFrame title={title} hideTitle={hideTitle} height={height} table={table} styles={frame} style={style} testID={testID} ref={ref}>
      {(width) => {
        const { d, dot } = sparklineLayout({ data, width, height, highlight, formatValue });
        return (
          <>
            {d && sparkMarks.casing && <Path testID={id("casing")} d={d} fill="none" strokeLinejoin="round" strokeLinecap="round" {...toSvgProps(sparkMarks.casing)} />}
            {d && <Path testID={id("line")} d={d} fill="none" strokeLinejoin="round" strokeLinecap="round" {...toSvgProps(sparkMarks.line)} />}
            {dot && <Circle testID={id("dot")} cx={dot.cx} cy={dot.cy} r={DOT_RADIUS} {...toSvgProps(sparkMarks.dot(true))} />}
          </>
        );
      }}
    </ChartFrame>
  );
}
