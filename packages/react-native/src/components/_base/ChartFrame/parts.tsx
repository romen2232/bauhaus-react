import type { ChartLabel, ChartTooltip, Segment, SvgMark } from "@bauhaus/core";
import { useState } from "react";
import { Line, Text as SvgText } from "react-native-svg";
import { toSvgProps } from "../../../adapter/to-svg-props";

/** One SVG label from a layout: anchored like web, centred on its y when `middle` is set. */
export function ChartText({ label, mark, testID }: { label: ChartLabel; mark: SvgMark; testID?: string }) {
  const { fontFamily, fontSize, fill, letterSpacing } = toSvgProps(mark);
  return (
    <SvgText
      testID={testID}
      x={label.x}
      y={label.y}
      textAnchor={label.anchor}
      alignmentBaseline={label.middle ? "middle" : undefined}
      fill={fill}
      fontFamily={fontFamily}
      fontSize={fontSize}
      letterSpacing={letterSpacing}
    >
      {mark.uppercase ? label.text.toUpperCase() : label.text}
    </SvgText>
  );
}

/** One SVG line from a layout segment, stroked by a mark. */
export function ChartLine({ segment, mark, testID }: { segment: Segment; mark: SvgMark; testID?: string }) {
  const { stroke, strokeWidth } = toSvgProps(mark);
  return <Line testID={testID} {...segment} stroke={stroke} strokeWidth={strokeWidth} />;
}

/** The pressed hit area's tooltip. Native has no hover: pressing shows it, pressing again or elsewhere moves or hides it. */
export function useTapTooltip(): { tooltip: ChartTooltip; toggle: (index: number, tip: NonNullable<ChartTooltip>) => void } {
  const [shown, setShown] = useState<(NonNullable<ChartTooltip> & { index: number }) | null>(null);
  return {
    tooltip: shown,
    toggle: (index, tip) => setShown((cur) => (cur?.index === index ? null : { index, ...tip })),
  };
}
