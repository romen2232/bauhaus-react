import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { LineChartSoft } from "./LineChartSoft";

const HID = { includeHiddenElements: true };
const pts = (...v: number[]) => v.map((value, i) => ({ label: ["Jan", "Feb", "Mar"][i]!, value }));
const series = [
  { id: "a", label: "A", data: pts(1, 5, 3) },
  { id: "b", label: "B", data: pts(2, 4, 6) },
  { id: "c", label: "C", data: pts(4, 1, 2) },
];

describe("LineChartSoft", () => {
  it("draws three charcoal paths told apart by dash, with no casing", async () => {
    await render(<LineChartSoft testID="c" title="Trend" series={series} />);
    const dashes = [0, 1, 2].map((i) => svgProps(`c-line-${i}`).strokeDasharray);
    expect(dashes).toEqual([undefined, "6 4", "1 4"].map((d) => (d === undefined ? undefined : d.split(" "))));
    expect(svgProps("c-line-0").stroke).toEqual(svgColor(color.charcoal));
    expect(screen.queryByTestId("c-casing-0", HID)).toBeNull();
  });

  it("colours the highlighted point in the tone", async () => {
    await render(<LineChartSoft testID="c" title="Trend" data={pts(1, 5, 3)} highlight="Feb" tone="red" />);
    expect(svgProps("c-point-1").fill).toEqual(svgColor(color.red));
    expect(svgProps("c-point-0").fill).toEqual(svgColor(color.charcoal));
  });

  it("shows every series' value when a hit area is pressed", async () => {
    await render(<LineChartSoft testID="c" title="Trend" series={series} />);
    await fireEvent.press(screen.getByTestId("c-hit-1", HID));
    expect(screen.getByText("Feb: A 5, B 4, C 1", HID)).toBeTruthy();
  });

  it("renders empty data and a single point without a line", async () => {
    const { rerender } = await render(<LineChartSoft testID="c" title="Trend" data={[]} />);
    expect(screen.getByRole("image", { name: "Trend. No data." })).toBeTruthy();
    await rerender(<LineChartSoft testID="c" title="Trend" data={pts(4)} />);
    expect(screen.queryByTestId("c-line-0", HID)).toBeNull();
    expect(svgProps("c-point-0").cx).toBeDefined();
  });
});
