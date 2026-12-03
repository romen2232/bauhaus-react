import type { ChartFrameSlots, ChartTable, ChartTooltip, Recipe } from "@bauhaus/core";
import { chartSummary } from "@bauhaus/core";
import { useState, type ReactNode } from "react";
import { Text, View, type LayoutChangeEvent, type TextStyle, type ViewStyle } from "react-native";
import Svg from "react-native-svg";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { useLayoutWidth } from "./useLayoutWidth";

export type ChartFrameStyles = {
  root: ViewStyle;
  caption: TextStyle;
  tooltipBox: ViewStyle;
  tooltipText: TextStyle;
  tooltipShadow?: ViewStyle;
  legendBox: ViewStyle;
  legendText: TextStyle;
};

const REST = { pressed: false, reducedMotion: false };

/** Native styles for a frame recipe. */
export function chartFrameStyles(recipe: Recipe<ChartFrameSlots>): ChartFrameStyles {
  const tooltip = toStyle(recipe.tooltip, REST);
  const legend = toStyle(recipe.legend, REST);
  return {
    legendBox: legend.container,
    legendText: legend.label,
    root: toStyle(recipe.root, REST).container,
    caption: toStyle(recipe.caption, REST).label,
    tooltipBox: tooltip.container,
    tooltipText: tooltip.label,
    tooltipShadow: tooltip.shadow,
  };
}

export type ChartFrameProps = NativeViewExtras & {
  title: string;
  hideTitle?: boolean;
  height: number;
  table: ChartTable;
  tooltip?: ChartTooltip;
  styles: ChartFrameStyles;
  /** Decorative content under the plot (a legend). Hidden from accessibility here. */
  after?: ReactNode;
  ref?: ViewRef;
  /** Draws the SVG content for the measured width. */
  children: (width: number) => ReactNode;
};

/**
 * Internal: the shared accessible chart shell. React Native has no table semantics, so the whole chart is
 * one image whose label is a spoken summary of the data. The drawing and the tooltip are hidden from screen readers.
 */
export function ChartFrame({ title, hideTitle, height, table, tooltip, styles, after, style, testID, ref, children }: ChartFrameProps) {
  const { width, onLayout } = useLayoutWidth();
  const [size, setSize] = useState({ w: 0, h: 0 });
  const onTooltipLayout = (e: LayoutChangeEvent) => setSize({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height });

  return (
    <View
      ref={ref}
      testID={testID}
      accessible
      accessibilityRole="image"
      accessibilityLabel={chartSummary(title, table)}
      style={[styles.root, style]}
    >
      {!hideTitle && <Text style={styles.caption}>{title}</Text>}
      <View testID={testID ? `${testID}-plot` : undefined} onLayout={onLayout} style={{ width: "100%", height }} {...HIDDEN}>
        <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
          {children(width)}
        </Svg>
        {tooltip && (
          <View
            testID={testID ? `${testID}-tooltip` : undefined}
            onLayout={onTooltipLayout}
            pointerEvents="none"
            style={{ position: "absolute", left: tooltip.x, top: tooltip.y, transform: [{ translateX: -size.w / 2 }, { translateY: -size.h }] }}
            {...HIDDEN}
          >
            {styles.tooltipShadow && <View style={[styles.tooltipShadow, { position: "absolute" }]} />}
            <View style={styles.tooltipBox}>
              <Text style={styles.tooltipText}>{tooltip.text}</Text>
            </View>
          </View>
        )}
      </View>
      {after && <View {...HIDDEN}>{after}</View>}
    </View>
  );
}
