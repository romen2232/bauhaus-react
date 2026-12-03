import { color } from "@bauhaus/tokens";
import { render } from "@testing-library/react-native";
import { svgColor, svgProps } from "../../../test/svg-props";
import { BarChartPlayful } from "./BarChartPlayful";

const HID = { includeHiddenElements: true };
const data = [{ label: "Jan", value: 3 }, { label: "Feb", value: 5 }, { label: "Mar", value: 2 }, { label: "Apr", value: 4 }];

describe("BarChartPlayful", () => {
  it("cycles red, blue, yellow bars outlined in 2px ink", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} />);
    expect([0, 1, 2, 3].map((i) => svgProps(`c-bar-${i}`).fill)).toEqual([color.red, color.blue, color.yellow, color.red].map(svgColor));
    expect(svgProps("c-bar-0").stroke).toEqual(svgColor(color.ink));
    expect(svgProps("c-bar-0").strokeWidth).toBe(2);
  });

  it("takes custom colours", async () => {
    await render(<BarChartPlayful testID="c" title="Sales" data={data} colors={["navy"]} />);
    expect(svgProps("c-bar-2").fill).toEqual(svgColor(color.navy));
  });
});
