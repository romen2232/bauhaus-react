import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { BarChartSwiss } from "./BarChartSwiss";

const HID = { includeHiddenElements: true };
const data = [{ label: "Jan", value: 3 }, { label: "Feb", value: 5 }, { label: "Mar", value: 2 }];
const bar = (i: number) => svgProps(`c-bar-${i}`);

describe("BarChartSwiss", () => {
  it("draws one ink bar per point", async () => {
    await render(<BarChartSwiss testID="c" title="Sales" data={data} />);
    for (const i of [0, 1, 2]) expect(bar(i).fill).toEqual(svgColor(color.ink));
    expect(bar(0).rx).toBe(0);
  });

  it("draws the highlighted bar in the accent colour, and only that one", async () => {
    await render(<BarChartSwiss testID="c" title="Sales" data={data} highlight="Feb" />);
    expect([0, 1, 2].filter((i) => bar(i).fill.payload !== svgColor(color.ink).payload)).toEqual([1]);
    expect(bar(1).fill).not.toEqual(svgColor(color.ink));
  });

  it("shows a tooltip when a hit area is pressed and hides it when pressed again", async () => {
    await render(<BarChartSwiss testID="c" title="Sales" data={data} />);
    await fireEvent.press(screen.getByTestId("c-hit-1", HID));
    expect(screen.getByText("Feb: 5", HID)).toBeTruthy();
    await fireEvent.press(screen.getByTestId("c-hit-1", HID));
    expect(screen.queryByText("Feb: 5", HID)).toBeNull();
  });

  it("moves the tooltip to another hit area", async () => {
    await render(<BarChartSwiss testID="c" title="Sales" data={data} />);
    await fireEvent.press(screen.getByTestId("c-hit-0", HID));
    await fireEvent.press(screen.getByTestId("c-hit-2", HID));
    expect(screen.queryByText("Jan: 3", HID)).toBeNull();
    expect(screen.getByText("Mar: 2", HID)).toBeTruthy();
  });

  it("renders empty data and reads No data", async () => {
    await render(<BarChartSwiss title="Sales" data={[]} />);
    expect(screen.getByRole("image", { name: "Sales. No data." })).toBeTruthy();
  });

  it("renders NaN and Infinity values without throwing", async () => {
    await render(<BarChartSwiss testID="c" title="Sales" data={[{ label: "a", value: Number.NaN }, { label: "b", value: Number.POSITIVE_INFINITY }]} />);
    expect(bar(0).height).toBe(0);
  });
});
