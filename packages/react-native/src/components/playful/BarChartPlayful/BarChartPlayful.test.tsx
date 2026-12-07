import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { BarChartPlayful } from "./BarChartPlayful";

const HID = { includeHiddenElements: true };
const data = [{ label: "Jan", value: 3 }, { label: "Feb", value: 5 }, { label: "Mar", value: 2 }, { label: "Apr", value: 4 }];

describe("BarChartPlayful", () => {
  it("draws every bar red (one series, one colour), outlined in 2px ink", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} />);
    expect([0, 1, 2, 3].map((i) => svgProps(`c-bar-${i}`).fill)).toEqual([color.red, color.red, color.red, color.red].map(svgColor));
    expect(svgProps("c-bar-0").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-bar-0").strokeWidth).toBe(2);
  });

  it("highlight keeps that bar in its tone and sets the others to paper", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} highlight="Feb" />);
    expect(svgProps("c-bar-1").fill).toEqual(svgColor(color.red));
    for (const i of [0, 2, 3]) expect(svgProps(`c-bar-${i}`).fill).toEqual(svgColor(color.paper));
  });

  it("an unknown highlight leaves every bar in its tone", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} highlight="Nope" />);
    for (const i of [0, 1, 2, 3]) expect(svgProps(`c-bar-${i}`).fill).toEqual(svgColor(color.red));
  });

  it("takes custom tones", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} tones={["navy"]} />);
    expect(svgProps("c-bar-2").fill).toEqual(svgColor(color.navy));
  });
});
