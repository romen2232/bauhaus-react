import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { LineChartSwiss } from "./LineChartSwiss";

const pts = (...v: number[]) => v.map((value, i) => ({ label: ["Jan", "Feb", "Mar"][i]!, value }));

describe("LineChartSwiss", () => {
  it("draws hairlines in ink, charcoal and muted text", async () => {
    const series = [1, 2, 3].map((n) => ({ id: `s${n}`, label: `S${n}`, data: pts(n, n + 1, n) }));
    await render(<LineChartSwiss testID="c" title="Trend" series={series} />);
    expect([0, 1, 2].map((i) => svgProps(`c-line-${i}`).stroke)).toEqual([color.ink, color.charcoal, color.mutedText].map(svgColor));
    expect([0, 1, 2].map((i) => svgProps(`c-line-${i}`).strokeWidth)).toEqual([1, 1, 1]);
  });

  it("draws one accent point at most", async () => {
    await render(<LineChartSwiss testID="c" title="Trend" data={pts(1, 2, 3)} highlight="Feb" />);
    const accent = svgColor(color.ink).payload;
    const fills = [0, 1, 2].map((i) => svgProps(`c-point-${i}`).fill.payload);
    expect(fills.filter((f: number) => f !== accent)).toHaveLength(1);
  });
});
