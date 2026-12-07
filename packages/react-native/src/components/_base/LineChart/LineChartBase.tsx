import type { ChartMarks, LineChartOwnProps, LineMarks } from "@bauhaus/core";
import { formatNumber, lineLayout, lineSeries } from "@bauhaus/core";
import { Fragment } from "react";
import { Text, View } from "react-native";
import Svg, { Circle, Line, Path, Rect } from "react-native-svg";
import { toSvgProps } from "../../../adapter/to-svg-props";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { ChartFrame, type ChartFrameStyles } from "../ChartFrame/ChartFrame";
import { ChartLine, ChartText, useTapTooltip } from "../ChartFrame/parts";

export type LineChartProps = LineChartOwnProps & NativeViewExtras & NativeRefExtras;

export type LineChartBaseProps = LineChartProps & {
  frame: ChartFrameStyles;
  marks: ChartMarks;
  lineMarks: LineMarks;
  gridlines: boolean;
};

const POINT_RADIUS = 4;

/**
 * Internal: line chart with up to three series. Draws core `lineLayout` with react-native-svg; tap a column for its values.
 * Two or more series get a decorative legend whose swatches reuse each series' line mark (colour and dash) over the casing.
 */
export function LineChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  data,
  series,
  highlight,
  frame,
  marks,
  lineMarks,
  gridlines,
  style,
  testID,
  ref,
}: LineChartBaseProps) {
  const { tooltip, toggle } = useTapTooltip();
  const all = lineSeries({ data, series });
  const { table } = lineLayout({ series: all, width: 0, height, highlight, showValues, formatValue });
  const id = (part: string, i: number) => (testID ? `${testID}-${part}-${i}` : undefined);

  const legendView =
    all.length > 1 ? (
      <View testID={testID ? `${testID}-legend` : undefined} style={[frame.legendBox, { flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 4 }]} {...HIDDEN}>
        {all.map((s, si) => (
          <View key={si} style={{ flexDirection: "row", alignItems: "center", columnGap: 6 }}>
            <Svg width={28} height={12} viewBox="0 0 28 12">
              {lineMarks.casing && <Line x1={5} x2={23} y1={6} y2={6} strokeLinecap="round" {...toSvgProps(lineMarks.casing)} />}
              <Line testID={testID ? `${testID}-legend-line-${si}` : undefined} x1={5} x2={23} y1={6} y2={6} strokeLinecap="round" {...toSvgProps(lineMarks.line(si))} />
            </Svg>
            <Text style={frame.legendText}>{s.label}</Text>
          </View>
        ))}
      </View>
    ) : undefined;

  return (
    <ChartFrame title={title} hideTitle={hideTitle} height={height} table={table} tooltip={tooltip} styles={frame} after={legendView} style={style} testID={testID} ref={ref}>
      {(width) => {
        const layout = lineLayout({ series: all, width, height, highlight, showValues, formatValue });
        return (
          <>
            {layout.ticks.map((t, i) => (
              <ChartText key={`t${i}`} label={t} mark={marks.tick} />
            ))}
            {gridlines && marks.grid && layout.grid.map((g, i) => <ChartLine key={`g${i}`} segment={g} mark={marks.grid!} />)}
            <ChartLine segment={layout.baseline} mark={marks.baseline} />
            {layout.lines.map((l) => (
              <Fragment key={`l${l.seriesIndex}`}>
                {lineMarks.casing && (
                  <Path testID={id("casing", l.seriesIndex)} d={l.d} fill="none" strokeLinejoin="round" strokeLinecap="round" {...toSvgProps(lineMarks.casing)} />
                )}
                <Path
                  testID={id("line", l.seriesIndex)}
                  d={l.d}
                  fill="none"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  {...toSvgProps(lineMarks.line(l.seriesIndex))}
                />
              </Fragment>
            ))}
            {layout.points.map((p, i) => (
              <Circle key={`p${i}`} testID={id("point", i)} cx={p.cx} cy={p.cy} r={POINT_RADIUS} {...toSvgProps(lineMarks.point(p.seriesIndex, p.isHighlighted))} />
            ))}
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
