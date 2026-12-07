import type { ChartMarks, DonutChartOwnProps, DonutMarks } from "@bauhaus/core";
import { donutLayout, formatNumber } from "@bauhaus/core";
import { Text, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { toSvgProps } from "../../../adapter/to-svg-props";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { ChartFrame, type ChartFrameStyles } from "../ChartFrame/ChartFrame";
import { ChartText, useTapTooltip } from "../ChartFrame/parts";

export type DonutChartProps = DonutChartOwnProps & NativeViewExtras & NativeRefExtras;

export type DonutChartBaseProps = DonutChartProps & {
  frame: ChartFrameStyles;
  marks: ChartMarks;
  donutMarks: DonutMarks;
  /** Slices beyond this limit are grouped into "Other". */
  maxSlices: number;
  /** Legend swatch shape: a circle (Playful, Soft) or a square (Swiss). */
  swatchShape: "circle" | "square";
};

/** Internal: donut chart. Draws core `donutLayout` with react-native-svg; tap a slice for its value. */
export function DonutChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  data,
  highlight,
  centerLabel,
  centerCaption,
  frame,
  marks,
  donutMarks,
  maxSlices,
  swatchShape,
  style,
  testID,
  ref,
}: DonutChartBaseProps) {
  const { tooltip, toggle } = useTapTooltip();
  const args = { data, height, maxSlices, highlight, showValues, formatValue, centerLabel, centerCaption };
  const { table, legend, highlightIndex } = donutLayout({ ...args, width: 0 });

  const legendView = (
    <View testID={testID ? `${testID}-legend` : undefined} style={[frame.legendBox, { flexDirection: "row", flexWrap: "wrap", columnGap: 16, rowGap: 4 }]} {...HIDDEN}>
      {legend.map((item, i) => (
        <View key={i} style={{ flexDirection: "row", alignItems: "center", columnGap: 6 }}>
          <Svg width={10} height={10} viewBox="0 0 10 10">
            {swatchShape === "circle" ? (
              <Circle testID={testID ? `${testID}-swatch-${i}` : undefined} cx={5} cy={5} r={4} {...toSvgProps(donutMarks.swatch(i, i === highlightIndex, highlightIndex))} />
            ) : (
              <Rect testID={testID ? `${testID}-swatch-${i}` : undefined} x={1} y={1} width={8} height={8} {...toSvgProps(donutMarks.swatch(i, i === highlightIndex, highlightIndex))} />
            )}
          </Svg>
          <Text style={frame.legendText}>{item.label}</Text>
          {item.value !== undefined && <Text style={frame.legendText}>{item.value}</Text>}
        </View>
      ))}
    </View>
  );

  return (
    <ChartFrame title={title} hideTitle={hideTitle} height={height} table={table} tooltip={tooltip} styles={frame} after={legendView} style={style} testID={testID} ref={ref}>
      {(width) => {
        const layout = donutLayout({ ...args, width });
        return (
          <>
            {layout.track && <Path testID={testID ? `${testID}-track` : undefined} d={layout.track} {...toSvgProps(donutMarks.track)} />}
            {layout.slices.map((s) => (
              <Path
                key={`s${s.index}`}
                testID={testID ? `${testID}-slice-${s.index}` : undefined}
                d={s.d}
                {...toSvgProps(donutMarks.slice(s.index, s.isHighlighted, highlightIndex))}
                onPress={() => toggle(s.index, s.tooltip)}
              />
            ))}
            <ChartText label={layout.centre} mark={marks.centre} />
            {layout.centreCaption && <ChartText label={layout.centreCaption} mark={marks.centreCaption} />}
          </>
        );
      }}
    </ChartFrame>
  );
}
