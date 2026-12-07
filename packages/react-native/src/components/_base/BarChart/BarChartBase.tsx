import type { BarChartOwnProps, ChartMarks, SvgMark } from "@bauhaus/core";
import { barLayout, formatNumber } from "@bauhaus/core";
import { Rect } from "react-native-svg";
import { toSvgProps } from "../../../adapter/to-svg-props";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { ChartFrame, type ChartFrameStyles } from "../ChartFrame/ChartFrame";
import { ChartLine, ChartText, useTapTooltip } from "../ChartFrame/parts";

export type BarChartProps = BarChartOwnProps & NativeViewExtras & NativeRefExtras;

export type BarChartBaseProps = BarChartProps & {
  frame: ChartFrameStyles;
  marks: ChartMarks;
  mark: (index: number, isHighlighted: boolean) => SvgMark;
  gridlines: boolean;
  barRadius: number;
};

/** Internal: vertical bar chart. Draws core `barLayout` with react-native-svg; tap a bar's column for its value. */
export function BarChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  data,
  highlight,
  frame,
  marks,
  mark,
  gridlines,
  barRadius,
  style,
  testID,
  ref,
}: BarChartBaseProps) {
  const { tooltip, toggle } = useTapTooltip();
  const { table } = barLayout({ data, width: 0, height, highlight, showValues, formatValue });
  const id = (part: string, i: number) => (testID ? `${testID}-${part}-${i}` : undefined);

  return (
    <ChartFrame title={title} hideTitle={hideTitle} height={height} table={table} tooltip={tooltip} styles={frame} style={style} testID={testID} ref={ref}>
      {(width) => {
        const layout = barLayout({ data, width, height, highlight, showValues, formatValue });
        return (
          <>
            {layout.ticks.map((t, i) => (
              <ChartText key={`t${i}`} label={t} mark={marks.tick} />
            ))}
            {gridlines && marks.grid && layout.grid.map((g, i) => <ChartLine key={`g${i}`} segment={g} mark={marks.grid!} />)}
            {layout.bars.map((b) => (
              <Rect
                key={`m${b.index}`}
                testID={id("bar", b.index)}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
                rx={barRadius}
                {...toSvgProps(mark(b.index, b.isHighlighted))}
              />
            ))}
            <ChartLine segment={layout.baseline} mark={marks.baseline} />
            {layout.categories.map((c, i) => (
              <ChartText key={`c${i}`} label={c} mark={marks.category} />
            ))}
            {layout.valueLabels.map((v, i) => (
              <ChartText key={`v${i}`} label={v} mark={marks.valueLabel} />
            ))}
            {layout.hits.map((h) => (
              <Rect
                key={`h${h.index}`}
                testID={id("hit", h.index)}
                x={h.x}
                y={h.y}
                width={h.width}
                height={h.height}
                fill="transparent"
                onPress={() => toggle(h.index, h.tooltip)}
              />
            ))}
          </>
        );
      }}
    </ChartFrame>
  );
}
